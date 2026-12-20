// Pages 高级模式：旧文章 URL 返回统一阅读器，API 继续复用现有实现。
import knowledgeApi from '../../cloudflare/_worker.js';
import { createResolver } from './shared.mjs';

const RANGE_MEDIA = /^\/static\/demos\/banpo\/media\/[^/]+\.(?:mp3|mp4)$/i;

function parseRange(header, total) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec((header || '').trim());
  if (!match) return null;
  const [, first, last] = match;
  let start;
  let end;
  if (first === '') {
    const suffix = Number(last);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return null;
    start = Math.max(0, total - suffix);
    end = total - 1;
  } else {
    start = Number(first);
    if (!Number.isSafeInteger(start)) return null;
    if (start >= total) return { unsatisfiable: true };
    end = last === '' ? total - 1 : Number(last);
    if (!Number.isSafeInteger(end) || end < start) return null;
    end = Math.min(end, total - 1);
  }
  return { start, end };
}

function rangeBody(body, start, end) {
  const reader = body.getReader();
  let position = 0;
  let remaining = end - start + 1;
  return new ReadableStream({
    async pull(controller) {
      try {
        while (remaining > 0) {
          const { done, value } = await reader.read();
          if (done) { controller.close(); return; }
          const chunkStart = position;
          const chunkEnd = chunkStart + value.byteLength;
          position = chunkEnd;
          const from = Math.max(start, chunkStart);
          const to = Math.min(end + 1, chunkEnd);
          if (to <= from) continue;
          controller.enqueue(value.subarray(from - chunkStart, to - chunkStart));
          remaining -= to - from;
          if (remaining <= 0) { controller.close(); reader.cancel().catch(() => {}); }
          return;
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
    cancel(reason) { return reader.cancel(reason); },
  });
}

// Cloudflare Pages 的静态层不处理 Range：音频/视频先经 Worker 补 206，Safari 才能播放和拖动。
async function serveStatic(request, env) {
  const pathname = new URL(request.url).pathname;
  if (!RANGE_MEDIA.test(pathname)) return env.ASSETS.fetch(request);
  const range = request.headers.get('range');
  const asset = await env.ASSETS.fetch(request);
  if (!asset.ok || asset.status === 206) return asset;
  if (!range) {
    const headers = new Headers(asset.headers);
    headers.set('Accept-Ranges', 'bytes');
    return new Response(request.method === 'HEAD' ? null : asset.body, { status: asset.status, statusText: asset.statusText, headers });
  }
  const total = Number(asset.headers.get('content-length') || 0);
  if (!total) return asset;
  const parsed = parseRange(range, total);
  if (!parsed) return asset;
  if (parsed.unsatisfiable) return new Response(null, { status: 416, headers: { 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes */' + total } });
  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Range', `bytes ${parsed.start}-${parsed.end}/${total}`);
  headers.set('Content-Length', String(parsed.end - parsed.start + 1));
  if (request.method === 'HEAD') return new Response(null, { status: 206, statusText: 'Partial Content', headers });
  return new Response(rangeBody(asset.body, parsed.start, parsed.end), { status: 206, statusText: 'Partial Content', headers });
}

let manifestPromise;
async function getResolver(env) {
  if (!manifestPromise) {
    manifestPromise = env.ASSETS.fetch(new Request('https://assets.local/index.json'))
      .then(async response => {
        if (!response.ok) throw new Error('目录索引暂不可用');
        return createResolver(await response.json());
      }).catch(error => { manifestPromise = null; throw error; });
  }
  return manifestPromise;
}
export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/') || url.pathname === '/ask') return knowledgeApi.fetch(request, env, context);
    if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    if (url.pathname.startsWith('/static/')) return serveStatic(request, env);
    if (/^\/(?:assets|notes)\//.test(url.pathname) || ['/index.json', '/plotly.min.js', '/embeddings.json', '/favicon.ico', '/robots.txt'].includes(url.pathname)) return env.ASSETS.fetch(request);
    try {
      const resolver = await getResolver(env);
      const known = url.pathname === '/' || url.pathname === '/index.html' || resolver.resolve(url.pathname).note;
      // Pages 会将 /index.html 重定向到 /；通过静态绑定取根入口正文。
      // 不传文章请求的条件缓存和 Range 头，避免把无正文的 304 改写成 200。
      const shellUrl = new URL('/', url);
      const shell = await env.ASSETS.fetch(new Request(shellUrl));
      if (!shell.ok) throw new Error('阅读器入口暂不可用');
      const headers = new Headers(shell.headers);
      headers.set('Cache-Control', 'no-cache');
      headers.set('Content-Type', 'text/html; charset=utf-8');
      return new Response(request.method === 'HEAD' ? null : shell.body, { status: known ? 200 : 404, headers });
    } catch {
      return new Response('目录索引暂不可用，请稍后重试。', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
  },
};
