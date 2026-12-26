---
title: 04 证书与 token 生命周期
aliases:
  - K3s 证书有效期
  - K3s CA 证书
  - K3s token
tags:
  - Kubernetes
  - K3s
  - 证书
  - 专题
created: 2026-12-20
updated: 2026-12-20
source: K3s 官方文档 · cli/certificate + cli/token + certmonitor.go（2026-12 核对）
status: 已验证
type: 章节
series: K3s 生产实践专题
volume: 卷二 · 证书与扩展
chapter: 04
---

# 04 证书与 token 生命周期

> [!abstract] 本课导读
> 叶子证书 365 天，CA 证书 10 年；自动续期藏在“重启”里。要不要换 token，和证书过期是两件不同的事。

<img class="site-svg" src="技术笔记/kubernetes/k3s/k3s 生产实践专题/卷二-证书与扩展/k3s-f04-证书时间轴.svg" alt="K3S-F04-证书时间轴.svg">

*<span class="fig-no">图 4-1</span> 叶子证书在到期前 120 天内、且 K3s 启动时才会续期；CA 不自动续期。*

## 先看期限表

| 对象 | 默认期限 | 自动续期 | 说明 |
| --- | --- | --- | --- |
| client / server 叶子证书 | **365 天** | 每次 `k3s` 启动时，已过期或距到期 ≤120 天自动续期（复用原私钥） | 老版本阈值 90 天；手动 `rotate` 才换新私钥 |
| CA 证书（server CA、client CA、request-header CA、etcd peer / server CA） | **10 年** | **不会自动续** | 自签；到期前 365 天开始 `CACertificateExpirationWarning` |
| server token / agent token | 长期有效（静态） | 不适用 | 不是证书；可 `k3s token rotate` |
| bootstrap token（`k3s token create`） | 默认 24h | 过期自动失效 | 适合临时加入节点；`--ttl 0` 才永不过期 |

> [!warning] 最容易踩的证书坑
> 自动续期 **只在 K3s 启动时发生**。证书监控每 30 分钟检查一次，在 ≤120 天时创建 Warning Event，消息本身提示 “restart k3s on this node to trigger automatic rotation”。如果一台 server 好几年不重启，叶子证书不会自己变新。把证书巡检和事件告警纳入运维，或安排滚动重启。

## 检查：一张表看完所有证书

```bash
# 查看本机所有证书的到期时间、剩余时间
sudo k3s certificate check --output table

# 自定义 data-dir 时必须指明
sudo k3s certificate check --data-dir /data/k3s --output table

# 看证书到期告警事件
sudo k3s kubectl get events -A --field-selector reason=CertificateExpirationWarning
sudo k3s kubectl get events -A --field-selector reason=CACertificateExpirationWarning
```

- `k3s certificate check` 每个文件会出现多行（叶子证书 + CA 证书），别误把 10 年的 CA 当成 1 年的叶子。
- `--output table` 是较新版本才有的格式；老版本直接跑 `k3s certificate check`。

## 手动轮换叶子证书

自动续期只延长有效期、复用原私钥；要换新私钥就手动 rotate：

```bash
sudo systemctl stop k3s
sudo k3s certificate rotate
sudo systemctl start k3s
```

- agent 节点把服务名换成 `k3s-agent`。
- 也可以 `k3s certificate rotate --service kubelet` 等只轮换某组证书；可选的 service 包括 `admin`、`api-server`、`controller-manager`、`scheduler`、`kubelet`、`kube-proxy`、`etcd` 等。

## CA 轮换是另一件事

- **不要用 `certificate rotate` 续 CA**；要用 `k3s certificate rotate-ca`。
- 默认自签 CA 的轮换是破坏性的：所有用 secure token 加入的节点要更新 token 的 CA hash，Pod 要重启以信任新根。按官方 staged 流程来，别覆盖 `/var/lib/rancher/k3s/server/tls` 正在使用的文件。
- 官方提供了 `contrib/util/rotate-default-ca-certs.sh` 与 `generate-custom-ca-certs.sh`；用之前先读脚本和证书文档。

## token 不是证书：谁有期限？

- **server token**：`/var/lib/rancher/k3s/server/token`（`node-token` 是软链），长期有效，可加入 server 和 agent。**它基本等于集群管理员权限，而且用于解密快照里的 bootstrap 数据。**
- **agent token**：`--agent-token`，默认与 server token 相同；单独设置后可只给 agent 用。会写到 `/var/lib/rancher/k3s/server/agent-token`。
- **bootstrap token**：`k3s token create` 生成，默认 24h 过期；适合一次性或临时加入节点。
- **轮换 server token**：`k3s token rotate --new-token=***`；之后所有 server 和用旧 token 加入的 agent 都必须改成新 token 后重启。**旧快照恢复仍需要旧 token**。

```bash
# 临时加一个 agent 用的 bootstrap token（默认 24h）
sudo k3s token create --ttl 24h
```

> [!note] kubeconfig 也有期限
> `k3s.yaml` 里嵌入的是管理员客户端证书。把 kubeconfig 拷到 CI 或笔记本后，它不会跟着集群续期；到期前要重新取。长期凭证建议走 OIDC 或 ServiceAccount。

> [!important] 本课核心
> **叶子 365 天、启动时续期；CA 10 年、不自动续。** 每年至少看一眼 `k3s certificate check --output table` 和两个证书 Warning 事件；不要等到 `kubectl` 报 `certificate has expired` 才行动。

## 相关笔记

- 上一章：[[卷一-安装基线/03-安装改动与文件地图|03 安装改动与文件地图]]
- 下一章：[[卷二-证书与扩展/05-多节点扩容|05 多节点扩容]]
- 备份时为什么要带 token：[[卷三-运维与速查/07-备份恢复与升级|07 备份恢复与升级]]
- 总索引：[[00-K3s 专题总索引|K3s 生产实践专题]]
