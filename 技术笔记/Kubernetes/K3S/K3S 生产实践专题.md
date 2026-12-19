---
title: K3s 生产实践专题
aliases:
  - K3s 注意事项
  - K3s 证书有效期
  - K3s 扩容
tags:
  - Kubernetes
  - K3s
  - 容器编排
  - 证书
  - 高可用
created: 2026-12-19
updated: 2026-12-19
source: K3s 官方文档与 install.sh 源码（2026-12 核对）
status: 已验证
type: 技术笔记
---

# K3s 生产实践专题

> [!summary] 一句话
> K3s 安装很轻，但节点上的状态不轻：**证书、token、etcd 快照、local-path 数据都在节点本地**。生产使用时要抓住五件事：server 用奇数台 embedded etcd、所有 server 关键参数一致、token 与快照成对备份、叶子证书靠重启续期、CA 10 年不会自动轮换。

> [!note] 版本口径
> 本文按 2026-12 的 K3s 官方文档与 `main` 分支 install.sh 核对。证书自动续期阈值在 2025-05 版本从 90 天改为 **120 天**（`v1.33.1+k3s1`、`v1.32.5+k3s1`、`v1.31.9+k3s1`、`v1.30.13+k3s1` 起）；`advanced.md` 目前仍残留 90 天的旧说法，以 `cli/certificate.md` 为准。

## 1. 上线前检查清单

- [ ] **节点名唯一**。K3s 用 hostname 当 Node 名，两台同名主机不能共存。云主机可能被重建重名时，加 `--with-node-id`，或在每台机显式设置 `--node-name`。
- [ ] **要 HA 就至少 3 台 server（奇数）**。单 server 默认用 SQLite，没有控制面冗余；embedded etcd 用 3、5、7 台 server，quorum 是 `n/2+1`。2 台 server 不构成 HA。
- [ ] **所有 server 的关键参数一致**：`--cluster-cidr`、`--service-cidr`、`--cluster-dns`、`--cluster-domain`、`--disable ...`、`--disable-network-policy`、`--secrets-encryption` 等。不一致时会报 `critical configuration value mismatch`，节点加不进来。
- [ ] **先确认 CIDR 不冲突**。默认 Pod `10.42.0.0/16`、Service `10.43.0.0/16`、CoreDNS `10.43.0.10`。要改必须在首次安装时规划好；和公司网段、VPC 或已有 k8s 冲突是最常见的返工原因。
- [ ] **固定注册入口要写进 TLS 证书**。给 VIP 或负载均衡域名加 `--tls-san`（每台 server 都要），否则 agent 用该入口注册会 TLS 校验失败。`--tls-san` 是追加 SAN，不是替换。
- [ ] **只开需要的端口**。至少：6443/tcp（agent → server）、10250/tcp（节点间）、Flannel VXLAN 8472/udp（或 WireGuard 51820/udp）；embedded etcd 另加 server 间的 2379-2380/tcp。**不要把 8472/udp 暴露到公网**。
- [ ] **防火墙不要指望 K3s 代配**。官方推荐关闭 firewalld / ufw；若保留，要放行 6443 并信任 Pod / Service CIDR。memory cgroup 要开启；RHEL 10 还要装 `kernel-modules-extra`。
- [ ] **token 当 root 密码保管**。server token 写在 `/var/lib/rancher/k3s/server/token`（`node-token` 是兼容软链），可加入 server 和 agent。要“快照 + token”成对备份；快照没有原 token 就解不开。
- [ ] **证书巡检放进运维**。叶子证书 365 天，只在 **K3s 启动时** 续期（到期前 120 天内）；别让服务器一年不重启。每季度跑 `k3s certificate check --output table`，并关注 `CertificateExpirationWarning` 事件。
- [ ] **CA 是 10 年、不会自动续**。第 9 年就该计划轮换；CA 警告事件是 `CACertificateExpirationWarning`。不要把 CA 私钥和快照当普通文件随便传。
- [ ] **备份不是只备 etcd**。embedded etcd 默认每 12 小时快照、每 server 留 5 份；默认只在本地磁盘，要外送 S3 或 NFS 才算灾备。SQLite 则要复制 `server/db/`，同样要带 token。
- [ ] **Secret 静态加密默认关闭**。新集群安装就加 `--secrets-encryption`；已有集群可在线启用，但需按 `k3s secrets-encrypt` 的官方步骤走。丢密钥 = 丢 Secret。
- [ ] **别把 local-path 当高可用存储**。它把 PV 数据放在 `/var/lib/rancher/k3s/storage` 的节点本地盘，Pod 会被钉在这台节点；节点坏＝数据可能不可用。生产有状态负载用 Longhorn 等复制存储并另做备份。
- [ ] **不要让安装脚本的临时参数成为唯一配置**。`K3S_*`、`INSTALL_K3S_EXEC`、命令行参数会写进 systemd unit / env；下次重装没带上就会丢。持久参数放 `/etc/rancher/k3s/config.yaml`（及 `config.yaml.d/`）。
- [ ] **升级按 server → agent，逐台来**。先 `k3s etcd-snapshot save`，再替换版本并重启；不要跨多个 minor。敏感业务先 `cordon` / `drain`。
- [ ] **卸载是毁数据的**。`k3s-uninstall.sh` 会停服务并删除本机 datastore、local-path 数据、`/var/lib/kubelet` 和配置。卸载或重装同主机名后还要 `kubectl delete node` 清 Node 与节点密码 secret。

## 2. 架构与选型：Server 与 Agent

- **Server**：`k3s server`，跑 kube-apiserver、controller-manager、scheduler、datastore，以及内嵌的 kubelet、containerd、CNI。**默认也可调度业务 Pod**。
- **Agent**：`k3s agent`，没有控制面和 datastore，只有 kubelet、containerd、CNI，用来扩算力。
- **Datastore 三选一**：SQLite（单 server 默认）、embedded etcd、外部 MySQL / PostgreSQL / etcd。

| 方案 | 最小 server 数 | 适合 | 关键限制 |
| --- | ---: | --- | --- |
| 单 server + SQLite | 1 | 开发、测试、边缘单机 | 控制面单点；要扩多 server 必须先转 embedded etcd |
| embedded etcd | 3（奇数） | 大多数自建生产集群 | 需要 server 间 2379 / 2380；靠快照备份 |
| 外部数据库 | 2 台以上 | 已有 DBA / DB 基础设施、规模较大 | 可用性取决于外部 DB；备份也归 DB |

> [!tip] 扩容口诀
> server 加奇数台（3 → 5 才提高容错），agent 可以按批加；**server 数量不要停在偶数**。从 3 台加 1 台到 4 台，容错没有变好，反而多了一个可能坏的 etcd 投票成员。

### 2.1 不能漏的端口

| 协议 / 端口 | 方向 | 用途 |
| --- | --- | --- |
| TCP 6443 | agent → server | K3s supervisor 与 kube-apiserver |
| TCP 10250 | 所有节点互访 | kubelet API / metrics（metrics-server 需要） |
| UDP 8472 | 所有节点互访 | Flannel VXLAN（默认后端） |
| TCP 2379-2380 | server ↔ server | embedded etcd（仅 embedded etcd HA） |
| UDP 51820 / 51821 | 所有节点互访 | Flannel WireGuard IPv4 / IPv6 后端 |
| TCP 5001 | 所有节点互访 | 启用内嵌分布式镜像仓库（Spegel）时 |

另外按需放行：NodePort 默认 TCP 30000-32767；保留默认 Traefik + ServiceLB 时会使用节点 80/443。`8472/udp` 不要暴露公网；etcd 的 2379/2380 只允许 server 内网。

### 2.2 系统前置与已知坑

- 只支持 Linux（x86_64 / armhf / arm64），Windows 不能直接跑 K3s 节点。官方最低：server 2C/2GB、agent 1C/512MB（不含业务负载）；数据目录用 SSD，etcd 写放大。
- hostname 唯一。RHEL 8.4 之前的 NetworkManager 有已知 bug，要禁用 `nm-cloud-setup`；RHEL 10 要装 `kernel-modules-extra`。
- Raspberry Pi OS 要在 cmdline 加 `cgroup_memory=1 cgroup_enable=memory`。
- iptables 1.8.0-1.8.4 有重复规则 bug；可用 `--prefer-bundled-bin` 使用 K3s 自带的 iptables（v1.8.8）。
- SELinux：安装脚本会装 `k3s-selinux`；启用强制模式要加 `--selinux`；自定义 `--data-dir` 与 SELinux 目前不兼容。
- Rootless 模式仍是实验特性，且不支持多节点 rootless 集群。

## 3. 安装改了哪些系统配置、生成了哪些文件

### 3.1 安装脚本写入（`curl ... | sh`）

| 路径 | 内容 | 备注 |
| --- | --- | --- |
| `/usr/local/bin/k3s` | 单一二进制 | 可用 `INSTALL_K3S_BIN_DIR` 改目录 |
| `/usr/local/bin/kubectl`、`crictl`、`ctr` | 指向 `k3s` 的软链 | 命令已存在时不覆盖；`INSTALL_K3S_SYMLINK=force` 才强制 |
| `/usr/local/bin/k3s-uninstall.sh` 或 `k3s-agent-uninstall.sh` | 卸载脚本 | agent 节点服务名叫 `k3s-agent` |
| `/usr/local/bin/k3s-killall.sh` | 停止 K3s 及容器、清理挂载的脚本 | 恢复快照、改配置时常用 |
| `/etc/systemd/system/k3s.service`（或 `k3s-agent.service`） | systemd unit | `ExecStartPre` 执行 `modprobe br_netfilter`、`modprobe overlay`；`Restart=always`；以 root 运行 |
| `/etc/systemd/system/k3s.service.env`（或 `k3s-agent.service.env`） | 环境文件，权限 0600 | 安装时把 `K3S_*`、`CONTAINERD_*`、`KINE_*` 和 `HTTP(S)_PROXY` / `NO_PROXY` 导进去 |

- 安装脚本会 **自动 modprobe 两个模块、启用 systemd 服务**；在 SELinux 主机上还会新增 Rancher 的 yum / zypp repo、安装 `k3s-selinux` 包并给二进制打 `container_runtime_exec_t` 标签（设 `INSTALL_K3S_SKIP_SELINUX_RPM=true` 可跳过）。
- 重装或升级启动前，脚本会 `iptables-save` 后过滤掉含 `KUBE-`、`flannel` 的规则再 restore；**它只清这些名字的规则**，不是帮你开放端口。
- 使用 OpenRC 时改写到 `/etc/init.d/k3s`、`/etc/rancher/k3s/k3s.env`、`/etc/logrotate.d/k3s`。

> [!warning] 安装脚本不会替你做的事
> 不会改 hostname、时间同步、swap、`/etc/sysctl.d` 持久化配置，也不会自动配防火墙或安全组；它只在 systemd 启动前 modprobe 模块。**主机前置条件要自己按官方 Requirements 准备。**

### 3.2 运行期会用到的关键配置与状态文件（重点）

以下默认都在 `--data-dir`（默认 `/var/lib/rancher/k3s`）下，改过数据目录要一起搬；`config.yaml`、`registries.yaml` 是用户可选项，不是 K3s 自动生成。

| 路径 | 是什么 | 注意 |
| --- | --- | --- |
| `/etc/rancher/k3s/k3s.yaml` | admin kubeconfig | 默认 root 所有、0600；里面带管理员客户端证书，等于 root 凭据。不要随便 `--write-kubeconfig-mode 0644` |
| `/etc/rancher/k3s/config.yaml`、`config.yaml.d/*.yaml` | 持久配置 | 安装脚本不管理，升级不丢；CLI 参数优先级更高 |
| `/etc/rancher/k3s/registries.yaml` | 镜像仓库配置 | 每台节点都需要 |
| `server/token` | server token（`node-token` 是软链） | 可加入 server 和 agent；有效期见下一节 |
| `server/tls/` | 各种 CA、叶子证书、私钥，如 `server-ca.crt`、`client-ca.crt`、`service.key` | 备份与快照里都有 CA 私钥 |
| `server/db/` | SQLite 或 etcd 的 datastore；`server/db/snapshots/` 是 etcd 快照 | SQLite 默认文件在 `server/db/` |
| `server/manifests/` | K3s 内置 addons：CoreDNS、Traefik、local-storage、metrics-server 等 | 内置 manifest 每次启动会被重写；自加的 AddOn 不跨 server 同步 |
| `server/cred/encryption-config.json` | 开启 `--secrets-encryption` 后的密钥配置 | 与 etcd 快照一起保护 |
| `agent/etc/containerd/config.toml` | 生成的 containerd 配置 | 要定制就放模板 `config-v3.toml.tmpl`（containerd 2.x）或 `config.toml.tmpl`（1.7） |
| `agent/etc/cni/net.d/10-flannel.conflist` | 默认 Flannel CNI 配置 | 选装其他 CNI 时不要和它打架 |
| `agent/kubelet.kubeconfig`、`agent/client-kubelet.crt` 等 | kubelet 身份与客户端证书 | 也是 365 天证书组 |
| `agent/containerd/containerd.log` | containerd 日志 | 镜像拉取失败看这里 |
| `storage/` | local-path Provisioner 的 PV 数据 | 默认 PVC 会建在这里；节点本地、不复制 |
| `data/` | K3s 解包的内嵌运行时（含 bundled 二进制） | 不在备份范围也行，可重建 |
| `/etc/rancher/node/password` | 节点密码（agent 启动时生成） | 集群里对应 `kube-system/<node>.node-password.k3s` |
| `/var/lib/kubelet/` | kubelet 的状态目录 | 卸载脚本会删除 |
| `/run/k3s/`、`/run/flannel/` | 运行时 socket / flannel 状态 | 重启即失；containerd socket 在 `/run/k3s/containerd/containerd.sock` |

还有两类**不是文件但会改**的系统状态：

- **iptables / nftables 规则**：kube-proxy、CNI、ServiceLB 会创建 `KUBE-*`、CNI、flannel 相关规则和路由；卸载这些组件时也要确认规则清理。
- **内核模块和路由**：`overlay`、`br_netfilter`，以及 Flannel 创建的 VXLAN 接口和路由。它们不写在 `/etc/sysctl.d` 里。

### 3.3 卸载会删什么

`/usr/local/bin/k3s-uninstall.sh`（agent 用 `k3s-agent-uninstall.sh`）会：停服务 → 卸载 unit / env → 删除 `/etc/rancher/k3s`、`/run/k3s`、`/run/flannel`、`/var/lib/kubelet`、默认 data dir（含 local-path 数据）→ 删 `k3s` 二进制、软链和脚本，并尝试移除 `k3s-selinux`。**不会**删外部数据库，也不会删外部 PV。卸载后记得 `kubectl delete node <节点名>`，否则旧 Node 对象和节点密码 secret 会阻止同名节点重新加入。

## 4. 证书和 token 有有效期吗？

### 4.1 期限表

| 对象 | 默认期限 | 自动续期 | 说明 |
| --- | --- | --- | --- |
| client / server 叶子证书 | **365 天** | 每次 `k3s` 启动时，若已过期或距到期 ≤120 天，自动续期（复用原私钥） | 老版本阈值 90 天；手动 `rotate` 才会换新私钥 |
| CA 证书（server CA、client CA、request-header CA、etcd peer / server CA） | **10 年** | **不会自动续** | 自签；到期前 365 天开始 `CACertificateExpirationWarning` |
| server token / agent token | 长期有效（静态） | 不适用 | 不是证书；可用 `k3s token rotate` 轮换 |
| bootstrap token（`k3s token create`） | 默认 24h | 过期自动失效 | 适合临时加入节点；`--ttl 0` 才永不过期 |

> [!warning] 最容易踩的证书坑
> 自动续期 **只在 K3s 启动时发生**。证书监控每 30 分钟检查一次，在 ≤120 天时创建 Warning Event，消息本身会提示“restart k3s on this node to trigger automatic rotation”。如果一台 server 好几年不重启，叶子证书不会自己变新。把 `k3s certificate check` 和 `CertificateExpirationWarning` 事件加进巡检，或安排滚动重启。

```bash
# 查看本机所有证书的到期时间、剩余时间
sudo k3s certificate check --output table

# 自定义 data-dir 时必须指明
sudo k3s certificate check --data-dir /data/k3s --output table

# 看证书到期告警事件
sudo k3s kubectl get events -A --field-selector reason=CertificateExpirationWarning
sudo k3s kubectl get events -A --field-selector reason=CACertificateExpirationWarning
```

叶子证书手动轮换（只会续期、不会换私钥的自动续期之外，需要新私钥时用）：

```bash
sudo systemctl stop k3s
sudo k3s certificate rotate
sudo systemctl start k3s
```

- agent 节点把服务名换成 `k3s-agent`。也可以 `k3s certificate rotate --service kubelet` 之类只轮换某组证书。
- `k3s certificate check` 每个文件会出现多行（叶子证书 + CA 证书），不要误把 10 年的 CA 当成 1 年的叶子。
- **CA 不要用 `certificate rotate` 来续**：要用 `k3s certificate rotate-ca`。默认自签 CA 的轮换是破坏性的：所有用 secure token 加入的节点要换新 token 的 CA hash，Pod 要重启信任新根。按官方流程先 staging 再全集群滚动，别覆盖 `/var/lib/rancher/k3s/server/tls` 里正在用的文件。

> [!note] kubeconfig 也有期限
> `k3s.yaml` 里嵌入的是管理员客户端证书。把 kubeconfig 拷到 CI 或笔记本后，它不会跟着集群续期；到期前要重新取。长期凭证建议走 OIDC 或 ServiceAccount，不要靠一个永久拷贝的管理员 kubeconfig。

## 5. 多节点集群：怎么扩、怎么新增节点

### 5.1 HA 拓扑先算清

- **3 server** 可容忍 1 台 server 故障；**5 server** 可容忍 2 台；**2 server 没有 HA**（quorum=2，坏 1 台就停）。
- server 间要通 TCP 2379-2380；不要把 etcd 端口放到 LB 上。
- 固定注册入口可以是 L4 LB、VIP、DNS；必须给所有 server 配 `--tls-san=<入口>`。Agent 加入后会在内部维护 server 列表并直接连接。

### 5.2 从零搭 3 server embedded etcd（最常用）

```bash
# server1：初始化 embedded etcd（只有第一台加 --cluster-init）
curl -sfL https://get.k3s.io | K3S_TOKEN='<强随机 token>' sh -s - server \
  --cluster-init \
  --tls-san <VIP或域名>

# 在 server1 上取 secure token（K10 开头），用于后续 server / agent 加入
sudo cat /var/lib/rancher/k3s/server/node-token

# server2 / server3：用同一个 token，--server 指向任一已就绪 server
curl -sfL https://get.k3s.io | K3S_TOKEN='<secure token>' sh -s - server \
  --server https://<server1>:6443 \
  --tls-san <VIP或域名>

# 等三台 server 都 Ready 后再加 agent
curl -sfL https://get.k3s.io | K3S_URL=https://<VIP或域名>:6443 K3S_TOKEN='<secure token>' sh -s -
```

- `K3S_URL` 一旦设置且没写 `server` / `agent`，安装脚本默认按 **agent** 安装。
- 不传 token 时 server 会自生成随机 token，从 `/var/lib/rancher/k3s/server/node-token` 取（它是 `server/token` 的软链）。
- 三台 server 全部 Ready 后，`k3s kubectl get nodes` 应看到 `control-plane,etcd,master`。每加一台 server 前，先确认现有 etcd 多数派健康。
- 生产把关键参数放进 `/etc/rancher/k3s/config.yaml`（`cluster-init`、`tls-san`、`node-ip` 等），别只在命令行里写。

### 5.3 已有一个单 server（SQLite），怎样扩成 HA？

官方做法：给现有 server 的配置加 `cluster-init: true` 并重启，K3s 会把默认 SQLite 切成 embedded etcd；然后按 5.2 的步骤加第 2、3 台 server。

> [!warning]
> 先停业务窗口并备份 `/var/lib/rancher/k3s/server/db/`、`server/token`、`config.yaml`。这一步是在把单点数据库改成 etcd 成员，失败要有回滚方案；之后再加 server。不要试图让多台 server 共用 SQLite。

### 5.4 新增 / 替换 agent

- 与 server 用兼容版本（生产建议完全相同）；`K3S_URL` 指向任一 server 或 VIP，`K3S_TOKEN` 使用 server 的 secure token（或单独的 agent token，或有 TTL 的 bootstrap token）。
- Agent 节点名必须唯一。批量云主机或重装时加 `--with-node-id`，或给 `--node-name`。
- 并发加入每批 ≤50 台（官方建议；join 时 CPU 有尖峰）。
- 重新使用旧主机名：先在集群里 `kubectl delete node <name>` 清掉 Node 和 `<node-name>.node-password.k3s` secret，再让节点加入。

官方 server sizing guide（不含业务负载）：

| server CPU | server RAM | 可带 agent 数 |
| ---: | ---: | ---: |
| 2 | 4 GB | 0-350 |
| 4 | 8 GB | 351-900 |
| 8 | 16 GB | 901-1800 |
| 16+ | 32 GB | 1800+ |

3 台 server 的 HA 组合可在这张表基础上约增加 50%；`cluster-cidr` 要覆盖计划中的节点数（官方提醒超过 255 节点时要调大 Pod CIDR）。

### 5.5 拆除 / 替换节点

1. 先 `kubectl cordon <node>`，再 `kubectl drain <node> --ignore-daemonsets --delete-emptydir-data`；确认 local-path 等本地数据已迁走或备份。
2. 在目标节点：`systemctl stop k3s-agent`（server 用 `k3s`）→ 执行 `/usr/local/bin/k3s-agent-uninstall.sh`（server 用 `k3s-uninstall.sh`）。
3. `kubectl delete node <node>`；删 Node 时会一并清理该节点的 node-password secret。
4. server 不能一次拆到多数派以下：3 台只能先拆 1 台并等剩余健康。永久移除 etcd 成员要按官方 embedded etcd / 快照恢复流程处理，**`kubectl delete node` 不等于 etcd 成员已安全移除**。quorum 已经丢了就不要继续删，改走快照恢复。

## 6. 备份、恢复与升级

### 6.1 备份矩阵

| 数据 | 做法 | 必备条件 |
| --- | --- | --- |
| embedded etcd | `k3s etcd-snapshot save --name pre-change`；默认每天 00:00 / 12:00 自动快照，每 server 留 5 份；可加 `--etcd-s3` 外送 | 同时保存 server token |
| SQLite | 备份 `/var/lib/rancher/k3s/server/db/` | 同时保存 server token |
| 外部数据库 | 用 DB 自己的备份 / 快照 | 同时保存 server token |

- 快照目录默认 `${data-dir}/server/db/snapshots`；用 `k3s etcd-snapshot ls` 查看。
- **快照 + token 必须成对**：快照用 server token 派生的密钥加密；换 token 还原会解不开。快照里还有 CA 私钥和加密配置，要和 token 一样按最高敏感级别保管。
- 只在本地盘留 5 份不算灾备：把快照送到 S3 / 对象存储（`--etcd-s3-*`）或异机，并定期做恢复演练。

### 6.2 embedded etcd 快照恢复（简版）

```bash
# 1. 所有 server 和 agent 停止 K3s 及容器
sudo k3s-killall.sh

# 2. 在选定的 server 上，用原 token 的上下文做 cluster-reset 恢复
sudo k3s server --cluster-reset \
  --cluster-reset-restore-path=/var/lib/rancher/k3s/server/db/snapshots/<snapshot>

# 3. 该 server 正常启动
sudo systemctl start k3s

# 4. 在其他 server 上：确认数据已备份后删掉旧的 server/db，再启动加入
sudo rm -rf /var/lib/rancher/k3s/server/db/
sudo systemctl start k3s

# 5. 所有 agent 重新启动
sudo systemctl start k3s-agent
```

- 恢复前停掉外部 watch（Rancher、CI、外部 kubectl），否则它们会带着旧 resourceVersion 继续 watch。
- 从旧快照恢复时版本只要仍符合 Kubernetes version skew policy 即可；不要恢复一个无法升级到的旧版本。
- 恢复到新主机要带原来的 server token（`--token=<原 token>`）。新节点恢复后，旧节点对象可能仍留在 etcd 里，需要手动清理。

### 6.3 升级

- 先 server，再 agent；server 一台一台来，等 Ready 再升下一台。
- 用 `INSTALL_K3S_VERSION=vX.Y.Z+k3s1` 固定版本；升级脚本会重新下载二进制、重写 unit / env 并重启服务。
- 重跑安装脚本时，原来通过 `K3S_*` / `INSTALL_K3S_EXEC` / 命令行给的参数必须再带一遍，否则会被清掉。推荐把配置放 `/etc/rancher/k3s/config.yaml`。
- 升级前 `k3s etcd-snapshot save --name pre-upgrade`；敏感业务先 `cordon` / `drain`。不要跨多个 minor 升级（version skew policy）。

### 6.4 Secret 加密与存储、内置组件

- `--secrets-encryption` 默认关闭。开启后生成 `/var/lib/rancher/k3s/server/cred/encryption-config.json`；用 `k3s secrets-encrypt status` 查看状态，`k3s secrets-encrypt rotate-keys` 轮换。HA 必须按官方顺序逐台重启。不要手工改或删这个文件。
- 默认 addons：`coredns`、`traefik`、`local-storage`、`metrics-server`，加上内嵌的 `servicelb` 和 Helm controller。不用就在安装时 `--disable traefik,servicelb,...`；默认 Traefik + ServiceLB 会占节点 80 / 443。
- `/var/lib/rancher/k3s/server/manifests` 里的内置 manifest 每次启动会被重写，不要改；自己加的 AddOn 不跨 server 同步，多 server 要自己保证内容一致。
- local-path 默认把 PV 建在节点本地 `/var/lib/rancher/k3s/storage`；Pod 会被钉在这台节点。生产有状态服务请自行做复制存储与独立备份。

## 7. 常用命令

```bash
# 节点和状态
sudo k3s kubectl get nodes -o wide
sudo k3s kubectl get pods -A -o wide
sudo systemctl status k3s          # agent 用 k3s-agent
sudo journalctl -u k3s -n 200 --no-pager

# 查看运行时和日志（不要用 docker ps）
sudo k3s crictl ps
sudo k3s crictl pods
sudo tail -f /var/lib/rancher/k3s/agent/containerd/containerd.log

# 改配置 / 升级前：让本机工作负载安全退出
sudo k3s kubectl cordon <node>
sudo k3s kubectl drain <node> --ignore-daemonsets --delete-emptydir-data
sudo k3s kubectl uncordon <node>

# 证书、快照
sudo k3s certificate check --output table
sudo k3s etcd-snapshot ls
sudo k3s etcd-snapshot save --name pre-change
```

K3s 默认使用内嵌 containerd，`docker ps` 看不到它的容器；`kubectl` / `crictl` / `ctr` 是同一个 `k3s` 二进制的软链。非 root 要自己 `export KUBECONFIG=/etc/rancher/k3s/k3s.yaml`（并解决 0600 权限）。

## 8. 参考资料

- [K3s Requirements](https://docs.k3s.io/installation/requirements) — 主机、端口、资源、防火墙前置条件
- [K3s Architecture](https://docs.k3s.io/architecture) — server / agent、节点注册、node-password
- [Configuration Options](https://docs.k3s.io/installation/configuration) — install script、config.yaml、优先级
- [certificate](https://docs.k3s.io/cli/certificate) — 证书有效期、check、rotate、rotate-ca
- [token](https://docs.k3s.io/cli/token) — secure token、agent token、bootstrap token、rotate
- [High Availability Embedded etcd](https://docs.k3s.io/datastore/ha-embedded) — cluster-init、加入 server、一致性参数
- [High Availability External DB](https://docs.k3s.io/datastore/ha) — 外部数据库 HA、固定注册地址、tls-san
- [Backup and Restore](https://docs.k3s.io/datastore/backup-restore) — SQLite、外部 DB、embedded etcd 的备份原则
- [etcd-snapshot](https://docs.k3s.io/cli/etcd-snapshot) — 快照计划、S3、恢复步骤
- [Secrets Encryption](https://docs.k3s.io/security/secrets-encryption) — 加密配置与密钥文件
- [Manual Upgrades](https://docs.k3s.io/upgrades/manual) — 升级顺序、version skew、drain 提示
- [Uninstall](https://docs.k3s.io/installation/uninstall) — 卸载脚本与数据清理
- [Known Issues](https://docs.k3s.io/known-issues) — iptables、Docker snap 等已知问题
- [install.sh 源码](https://github.com/k3s-io/k3s/blob/main/install.sh) — 安装脚本实际写入的文件与 SELinux 逻辑
- [certmonitor.go](https://github.com/k3s-io/k3s/blob/main/pkg/certmonitor/certmonitor.go) — 30 分钟巡检与证书事件

## 9. 相关笔记

- [[技术笔记/Kubernetes/K3S/如何部署K3S|如何部署 K3S]] — 安装步骤与私有镜像仓库
- [[技术笔记/Kubernetes/Kubernetes常见问题|Kubernetes 常见问题]]
- [[技术笔记/Kubernetes/高可用/01 etcd备份恢复|etcd 备份恢复]]
- [[技术笔记/Kubernetes/安全/开启防火墙|开启防火墙]] — Kubernetes 所需端口列表
- [[技术笔记/Kubernetes/Kubernetes|Kubernetes 知识库]]

