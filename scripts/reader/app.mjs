import { createResolver, noteHref, rawHref, headingId } from './shared.mjs';
import { createMarkdown, enhanceDiagrams } from './markdown.mjs';
import { renderNavigation } from './navigation.mjs';
import { enhanceContent } from './content.mjs';

const $ = selector => document.querySelector(selector);
const article = $('#article');
const status = $('#status');
const source = $('#source');
let manifest, resolver, markdown, current, currentRaw = '', sourceMode = false;
let navigation = 0;
let loadController;
let loading = false;
const rawCache = new Map();
const scriptLoads = new Map();
const REPO_BLOB = 'https://github.com/wuhy80/wuhy-notes/blob/main/';
// 构建期生成、仓库里没有对应源文件的页面：不给「编辑」入口，也不进相关笔记
const GENERATED_PATHS = new Set(['index.md', '最近更新.md', '标签索引.md']);
let tagCounts = new Map();

function message(text) { status.textContent = text; status.hidden = !text; }
function makeLink(note, label = note.title) {
  const a = document.createElement('a');
  a.href = noteHref(note);
  a.textContent = label;
  return a;
}
async function fetchRaw(note, signal) {
  if (rawCache.has(note.path)) return rawCache.get(note.path);
  const response = await fetch(rawHref(note.path, note.hash), { signal });
  if (!response.ok || /text\/html/.test(response.headers.get('content-type') || '')) throw new Error('正文读取失败（HTTP ' + response.status + '）');
  const raw = await response.text();
  rawCache.set(note.path, raw);
  if (rawCache.size > 24) rawCache.delete(rawCache.keys().next().value);
  return raw;
}
function loadScript(url) {
  if (!scriptLoads.has(url)) {
    scriptLoads.set(url, new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.onload = resolve;
      script.onerror = () => { scriptLoads.delete(url); script.remove(); reject(new Error('阅读工具加载失败')); };
      document.head.appendChild(script);
    }));
  }
  return scriptLoads.get(url);
}
function activateTree() {
  for (const a of $('#tree').querySelectorAll('a')) {
    const active = a.dataset.path === current?.path || a.dataset.groupActive === 'true';
    a.toggleAttribute('aria-current', active);
    a.classList.toggle('active', active);
    if (active) {
      a.setAttribute('aria-current', 'page');
      for (let parent = a.parentElement; parent && parent !== $('#tree'); parent = parent.parentElement) {
        if (parent.tagName === 'DETAILS') parent.open = true;
      }
    }
  }
}
function renderTree(filter = '') {
  renderNavigation(manifest, current, filter);
  activateTree();
}
/* ── 链接悬停预览（仅精确指针设备） ─────────────────────────────────────── */
let previewTimer, previewTarget;

function plainExcerpt(raw) {
  return raw
    .replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '')
    .replace(/^\s*(?:```|~~~)[\s\S]*?^\s*(?:```|~~~)\s*$/gm, ' ')
    .replace(/%%[\s\S]*?%%/g, ' ')
    .replace(/!\[\[[^\]]*\]\]/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[\[([^\]|]+)(?:\\?\|([^\]]*))?\]\]/g, (_, target, label) => label || target)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}[-*+]\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/[*_`~|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function hidePreview() {
  clearTimeout(previewTimer);
  const box = $('#link-preview');
  if (box) box.hidden = true;
}

async function showPreview(anchor, note) {
  const box = $('#link-preview');
  if (!box) return;
  box.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = note.title;
  box.append(title);
  if ((note.tags || []).length) {
    const tags = document.createElement('span');
    tags.className = 'preview-tags';
    tags.textContent = note.tags.slice(0, 4).join(' · ');
    box.append(tags);
  }
  const excerpt = document.createElement('p');
  excerpt.className = 'preview-excerpt';
  excerpt.textContent = '读取摘要…';
  box.append(excerpt);
  const rect = anchor.getBoundingClientRect();
  const width = Math.min(340, window.innerWidth - 24);
  box.style.width = width + 'px';
  box.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)) + 'px';
  box.style.top = (rect.bottom + 158 < window.innerHeight ? rect.bottom + 8 : Math.max(8, rect.top - 138)) + 'px';
  box.hidden = false;
  try {
    const raw = await fetchRaw(note);
    if (box.hidden) return;
    const text = plainExcerpt(raw);
    excerpt.textContent = text.length > 200 ? text.slice(0, 200) + '…' : (text || '（暂无摘要）');
  } catch {
    excerpt.textContent = '（摘要读取失败）';
  }
}

function setupLinkPreview() {
  if (!article || window.matchMedia('(pointer: coarse)').matches) return;
  article.addEventListener('mouseover', event => {
    const anchor = event.target.closest('a[href]');
    if (!anchor || !article.contains(anchor) || previewTarget === anchor) return;
    previewTarget = anchor;
    clearTimeout(previewTimer);
    const url = new URL(anchor.getAttribute('href'), location.href);
    if (url.origin !== location.origin) { hidePreview(); return; }
    const note = resolver.resolve(url.pathname).note;
    if (!note || note.path === current?.path) { hidePreview(); return; }
    previewTimer = setTimeout(() => showPreview(anchor, note), 160);
  });
  article.addEventListener('mouseout', event => {
    const anchor = event.target.closest('a[href]');
    if (!anchor) return;
    const next = event.relatedTarget;
    if (next && next.closest && next.closest('a[href]') === anchor) return;
    previewTarget = null;
    hidePreview();
  });
  window.addEventListener('scroll', hidePreview, { passive: true });
  window.addEventListener('blur', hidePreview);
}

/* ── 相关笔记：链接关系 + 共享标签（按标签稀有度加权） ────────────────── */
function relatedNotes(refs, outgoing, limit = 12) {
  const refPaths = new Set(refs.map(note => note.path));
  const outPaths = new Set(outgoing.map(note => note.path));
  const currentTags = new Set((current.tags || []).map(tag => tag.toLowerCase()));
  const section = current.path.includes('/') ? current.path.split('/')[0] : '';
  const scored = [];
  for (const note of manifest.notes) {
    if (note.path === current.path || GENERATED_PATHS.has(note.path)) continue;
    let score = 0;
    if (refPaths.has(note.path)) score += 6;
    if (outPaths.has(note.path)) score += 5;
    let informative = 0;
    for (const tag of note.tags || []) {
      const key = tag.toLowerCase();
      if (!currentTags.has(key)) continue;
      const count = tagCounts.get(tag) || 1;
      // 只把「不算太常见」的标签当作相关性依据，避免「算法」这类大标签把一切连起来
      if (count > 60) continue;
      informative += 1;
      score += 3 / Math.log2(count + 2);
    }
    if (informative >= 2) score += Math.min(informative - 1, 3) * 0.3;
    if (score >= 0.8) {
      if (section && note.path.startsWith(section + '/')) score += 0.4;
      scored.push({ note, score, informative });
    }
  }
  scored.sort((a, b) => b.score - a.score
    || b.informative - a.informative
    || String(b.note.updated || '').localeCompare(String(a.note.updated || '')));
  if (scored.length) return scored.slice(0, limit).map(entry => entry.note);
  // 没有标签、没有链接时，退回「同一子目录」的邻居，总比空着有用
  if (!current.path.includes('/')) return [];
  const dir = current.path.split('/').slice(0, -1).join('/');
  return manifest.notes
    .filter(note => note.path !== current.path && !GENERATED_PATHS.has(note.path) && note.path.split('/').slice(0, -1).join('/') === dir)
    .sort((a, b) => String(b.updated || '').localeCompare(String(a.updated || '')))
    .slice(0, limit);
}

function renderToc() {
  const links = [...article.querySelectorAll('h2[id], h3[id]')].map(h => {
    const a = document.createElement('a');
    a.href = '#' + encodeURIComponent(h.id);
    a.textContent = h.textContent;
    a.classList.toggle('subheading', h.tagName === 'H3');
    return a;
  });
  $('#toc').replaceChildren(...links);
  $('#toc-box').hidden = !links.length;
}
function renderBacklinks() {
  const refs = manifest.notes.filter(note => !GENERATED_PATHS.has(note.path) && note.links.some(target => resolver.resolve(target, note.path).note?.path === current.path));
  $('#backlinks').replaceChildren(...refs.map(note => makeLink(note)));
  if (!refs.length) $('#backlinks').textContent = '暂无其他笔记链接到本文';
  const outgoing = current.links.map(target => resolver.resolve(target, current.path).note).filter(Boolean);
  const related = relatedNotes(refs, outgoing);
  $('#related').replaceChildren(...related.map(note => {
    const a = makeLink(note);
    a.className = 'chip';
    return a;
  }));
  if (!related.length) $('#related').textContent = '暂无相关笔记';
  const showFoot = !document.body.classList.contains('landing') && !document.body.classList.contains('virtual-page');
  $('#article-foot').hidden = !showFoot;
  $('#relations-rail').hidden = !showFoot;
  const svg = $('#local-graph');
  svg.replaceChildren();
  const make = (tag, attributes) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    return el;
  };
  related.forEach((note, i) => {
    const angle = 2 * Math.PI * i / related.length - Math.PI / 2;
    const x = 120 + 80 * Math.cos(angle), y = 87 + 62 * Math.sin(angle);
    svg.append(make('line', { x1: 120, y1: 87, x2: x, y2: y, stroke: 'var(--line)' }));
    const a = make('a', { href: note.url, 'aria-label': note.title });
    const title = make('title', {});
    title.textContent = note.title;
    a.append(title, make('circle', { cx: x, cy: y, r: 4, fill: 'var(--ink-faint)' }));
    svg.append(a);
  });
  svg.append(make('circle', { cx: 120, cy: 87, r: 6, fill: 'var(--accent)' }));
}
async function expandEmbeds(root, note, chain, signal) {
  for (const element of root.querySelectorAll('[data-embed]')) {
    const target = resolver.resolve(element.dataset.embed, note.path);
    if (!target.note || chain.includes(target.note.path) || chain.length >= 3) continue;
    const raw = await fetchRaw(target.note, signal);
    const box = document.createElement('div');
    box.className = 'embedded-content';
    box.innerHTML = markdown.render(raw, target.note.path);
    if (target.hash) {
      const id = target.hash.startsWith('^') ? target.hash.slice(1) : headingId(target.hash);
      const anchor = [...box.querySelectorAll('[id]')].find(node => node.id === id);
      if (!anchor) continue;
      const fragment = document.createDocumentFragment();
      fragment.append(anchor.cloneNode(true));
      if (/^H[1-6]$/.test(anchor.tagName)) {
        for (let next = anchor.nextElementSibling; next; next = next.nextElementSibling) {
          if (/^H[1-6]$/.test(next.tagName) && Number(next.tagName[1]) <= Number(anchor.tagName[1])) break;
          fragment.append(next.cloneNode(true));
        }
      }
      box.replaceChildren(fragment);
    }
    await expandEmbeds(box, target.note, [...chain, target.note.path], signal);
    element.append(box);
  }
}
function normalizeFrames(root) {
  for (const frame of root.querySelectorAll('iframe')) {
    const url = new URL(frame.getAttribute('src') || '', location.href);
    if (!['http:', 'https:'].includes(url.protocol)) { frame.remove(); continue; }
    if (url.hostname === 'wuhy-notes.pages.dev' && url.pathname.startsWith('/static/')) frame.src = url.pathname;
    frame.loading = 'lazy';
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation');
    frame.referrerPolicy = 'no-referrer';
  }
}
async function renderArticle(id) {
  article.innerHTML = '<div class="markdown-preview-view">' + markdown.render(currentRaw, current.path) + '</div>';
  if (!article.querySelector('h1')) {
    const h1 = document.createElement('h1');
    h1.textContent = current.title;
    article.firstElementChild.prepend(h1);
  }
  article.querySelector('h1')?.classList.add('article-title');
  await expandEmbeds(article, current, [current.path], loadController.signal);
  if (id !== navigation) return;
  normalizeFrames(article);
  enhanceContent(article);
  renderToc();
  renderBacklinks();
  const loads = [];
  if (article.querySelector('[data-lab]')) loads.push(loadScript('/static/js/lab-widgets.js'));
  if (article.querySelector('[data-language="dataview"], [data-language="dataviewjs"], [data-language="tagcloud"], [data-language="vocab-notebook"]')) {
    loads.push(loadScript('/static/dataview-lite.js'));
  }
  if ([...article.querySelectorAll('table')].some(table => [...table.querySelectorAll('thead th')].map(th => th.textContent.trim()).join('|') === '原文|译文')) {
    loads.push(loadScript('/static/bilingual-reader.js'));
  }
  await Promise.all(loads);
  if (id !== navigation) return;
  document.dispatchEvent(new CustomEvent('nav', { detail: { url: location.pathname } }));
  await enhanceDiagrams(article, () => id === navigation && !sourceMode).catch(error => console.warn(error));
  if (id === navigation && !sourceMode) scrollToHash();
}
function scrollToHash() {
  if (!location.hash) return;
  let hash;
  try { hash = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  const target = document.getElementById(hash) || document.getElementById(headingId(hash));
  target?.scrollIntoView({ block: 'start' });
}
async function navigate() {
  const id = ++navigation;
  loadController?.abort();
  loadController = new AbortController();
  hidePreview();
  const result = resolver.resolve(location.pathname);
  const note = result.note || (location.pathname === '/' ? manifest.notes.find(n => n.path === 'index.md') : null);
  if (!note) {
    current = null;
    article.replaceChildren();
    source.hidden = true;
    message('未找到这篇公开笔记。请从左侧目录选择文章。');
    document.title = '未找到笔记 · 格物志';
    return;
  }
  current = note;
  document.body.classList.toggle('landing', note.path === 'index.md');
  closeDrawer();
  const virtual = note.path === TAG_INDEX_PATH;
  document.body.classList.toggle('virtual-page', virtual);
  loading = true;
  currentRaw = '';
  source.querySelector('code').textContent = '';
  source.hidden = true;
  article.hidden = false;
  document.title = (virtual ? '标签索引' : note.title) + ' · 格物志';
  document.body.dataset.slug = note.path.replace(/\.md$/i, '');
  $('#breadcrumb').textContent = 'Home  ›  ' + (virtual ? '标签索引' : note.path.replace(/\.md$/i, '').split('/').join('  ›  '));
  $('#metadata').textContent = virtual ? '' : (note.updated || '').slice(0, 10);
  $('#download').hidden = virtual;
  $('#download').href = rawHref(note.path);
  $('#download').download = note.path.split('/').at(-1);
  $('#edit-link').hidden = virtual || GENERATED_PATHS.has(note.path);
  $('#edit-link').href = REPO_BLOB + note.path.split('/').map(encodeURIComponent).join('/');
  renderTree($('#filter').value);
  if (virtual) {
    loading = false;
    $('#toc-box').hidden = true;
    $('#toc').replaceChildren();
    renderTagIndex();
    renderPortal();
    message('');
    if (location.hash) {
      let target = null;
      try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* 保留原样的 hash */ }
      if (target) {
        target.closest('details')?.setAttribute('open', '');
        target.scrollIntoView({ block: 'start' });
      }
    }
    return;
  }
  message('正在读取笔记…');
  article.replaceChildren();
  renderPortal();
  try {
    currentRaw = await fetchRaw(note, loadController.signal);
    if (id !== navigation) return;
    loading = false;
    $('#metadata').textContent = (note.updated || '').slice(0, 10) + '，' + Math.max(1, Math.ceil(currentRaw.length / 700)) + ' 分钟阅读';
    source.querySelector('code').textContent = currentRaw;
    article.hidden = sourceMode;
    source.hidden = !sourceMode;
    if (!sourceMode) await renderArticle(id);
    else document.dispatchEvent(new CustomEvent('nav'));
    if (id === navigation) message('');
  } catch (error) {
    if (id === navigation) loading = false;
    if (error.name !== 'AbortError' && id === navigation) message(error.message + '，可以刷新重试或下载 MD。');
  }
}
function changeMode(value) {
  if (!current || sourceMode === value) return;
  sourceMode = value;
  $('#read-mode').setAttribute('aria-pressed', String(!value));
  $('#source-mode').setAttribute('aria-pressed', String(value));
  if (loading) {
    article.hidden = value;
    source.hidden = !value;
    return;
  }
  if (value) {
    navigation++;
    article.replaceChildren();
    article.hidden = true;
    source.hidden = false;
    $('#toc').replaceChildren();
    $('#toc-box').hidden = true;
    document.dispatchEvent(new CustomEvent('nav'));
  } else {
    article.hidden = false;
    source.hidden = true;
    renderArticle(navigation).catch(error => message(error.message));
  }
}
let searchController, searchTimer;
async function search() {
  searchController?.abort();
  searchController = new AbortController();
  const query = $('#query').value.trim();
  const results = $('#results');
  results.replaceChildren();
  if (!query) { $('#search-status').textContent = '按标题、路径和标签即时检索；全文搜索使用站点索引。'; return; }
  const local = manifest.notes.filter(note => (note.title + ' ' + note.path + ' ' + note.tags.join(' ')).toLowerCase().includes(query.toLowerCase())).slice(0, 40);
  function append(note, excerpt) {
    const a = makeLink(note);
    const p = document.createElement('small');
    p.textContent = excerpt || note.path;
    a.append(p);
    results.append(a);
  }
  local.forEach(note => append(note));
  $('#search-status').textContent = '本地匹配 ' + local.length + ' 篇，正在查询全文…';
  try {
    const apiOrigin = document.querySelector('meta[name="reader-api-origin"]')?.content || '';
    const response = await fetch(apiOrigin + '/api/search?q=' + encodeURIComponent(query) + '&limit=20', { signal: searchController.signal });
    if (!response.ok) throw new Error('全文索引暂不可用');
    const data = await response.json();
    const rows = data.results || data.notes || [];
    const seen = new Set(local.map(n => n.path));
    for (const row of rows) {
      const note = resolver.resolve(row.path).note;
      if (note && !seen.has(note.path)) {
        seen.add(note.path);
        append(note, String(row.abstract || row.excerpt || '').replace(/<[^>]*>/g, ''));
      }
    }
    $('#search-status').textContent = '找到 ' + seen.size + ' 篇笔记';
  } catch (error) {
    if (error.name !== 'AbortError') $('#search-status').textContent = '本地匹配 ' + local.length + ' 篇；全文索引暂不可用。';
  }
}
function openSearch() { $('#search-dialog').showModal(); $('#query').focus(); search(); }
document.addEventListener('click', event => {
  const a = event.target.closest('a[href]');
  if (!a || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || a.hasAttribute('download') || a.target) return;
  const url = new URL(a.getAttribute('href'), location.href);
  if (url.origin !== location.origin || !resolver || !resolver.resolve(url.pathname).note || url.pathname.startsWith('/notes/')) return;
  event.preventDefault();
  $('#search-dialog').close();
  closeDrawer();
  if (url.pathname === location.pathname && url.hash) {
    history.pushState(null, '', url);
    scrollToHash();
  } else {
    history.pushState(null, '', url);
    window.scrollTo(0, 0);
    navigate();
  }
});
window.addEventListener('popstate', navigate);
$('#read-mode').addEventListener('click', () => changeMode(false));
$('#source-mode').addEventListener('click', () => changeMode(true));
$('#filter').addEventListener('input', () => renderTree($('#filter').value));
$('#search-toggle').addEventListener('click', openSearch);
$('#query').addEventListener('input', () => { clearTimeout(searchTimer); searchController?.abort(); searchTimer = setTimeout(search, 180); });
$('#search-dialog').addEventListener('close', () => searchController?.abort());
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if ($('#search-dialog').open) {
      event.preventDefault();
      $('#search-dialog').close();
    }
    closeDrawer();
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
});
$('#menu').addEventListener('click', () => toggleDrawer());
$('#drawer-backdrop').addEventListener('click', closeDrawer);
document.documentElement.dataset.theme = document.documentElement.getAttribute('saved-theme') || 'light';
document.addEventListener('themechange', event => {
  if (document.documentElement.dataset.theme === event.detail.theme) return;
  document.documentElement.dataset.theme = event.detail.theme;
  if (!sourceMode && !loading) {
    const id = navigation;
    enhanceDiagrams(article, () => id === navigation && !sourceMode).catch(error => console.warn(error));
  }
});
$('#focus-mode').setAttribute('aria-pressed', String(document.body.classList.contains('reader-focus')));
$('#focus-mode').addEventListener('click', () => {
  const focused = document.body.classList.toggle('reader-focus');
  $('#focus-mode').setAttribute('aria-pressed', String(focused));
  try { localStorage.setItem('reader-focus', focused ? '1' : '0'); } catch (e) { /* 隐私模式忽略 */ }
});

/* ── Wiki 形态：目录抽屉、首页门户、标签索引 ───────────────────────────── */
const TAG_INDEX_PATH = '标签索引.md';

function closeDrawer() {
  $('#sidebar').classList.remove('is-open');
  $('#menu').setAttribute('aria-expanded', 'false');
  $('#drawer-backdrop').hidden = true;
}
function toggleDrawer(open = !$('#sidebar').classList.contains('is-open')) {
  $('#sidebar').classList.toggle('is-open', open);
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#drawer-backdrop').hidden = !open;
}
function tagMap() {
  const map = new Map();
  for (const note of manifest.notes) {
    if (note.path === TAG_INDEX_PATH) continue;
    for (const tag of note.tags || []) {
      if (!map.has(tag)) map.set(tag, []);
      map.get(tag).push(note);
    }
  }
  return map;
}
function openRandom() {
  const pool = manifest.notes.filter(note => note.path !== TAG_INDEX_PATH);
  if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  history.pushState(null, '', pick.url);
  window.scrollTo(0, 0);
  closeDrawer();
  navigate();
}
function renderPortal() {
  const portal = $('#portal');
  portal.replaceChildren();
  const landing = document.body.classList.contains('landing');
  portal.hidden = !landing;
  if (!landing) return;
  const hero = document.createElement('section');
  hero.className = 'portal-hero';
  const kicker = document.createElement('p');
  kicker.className = 'portal-kicker';
  kicker.textContent = '知识库 · ' + manifest.notes.length + ' 篇笔记';
  const searchButton = document.createElement('button');
  searchButton.type = 'button';
  searchButton.className = 'portal-search';
  const label = document.createElement('span');
  label.textContent = '搜索标题、标签与全文';
  const kbd = document.createElement('kbd');
  kbd.textContent = 'Ctrl K';
  searchButton.append(label, kbd);
  searchButton.addEventListener('click', openSearch);
  const actions = document.createElement('p');
  actions.className = 'portal-actions';
  const tagLink = document.createElement('a');
  tagLink.href = '/标签索引.html';
  tagLink.textContent = '标签索引';
  const recentLink = document.createElement('a');
  recentLink.href = '/最近更新.html';
  recentLink.textContent = '最近更新';
  const randomButton = document.createElement('button');
  randomButton.type = 'button';
  randomButton.textContent = '随机一篇';
  randomButton.addEventListener('click', openRandom);
  actions.append(tagLink, recentLink, randomButton);
  hero.append(kicker, searchButton, actions);
  const cloud = document.createElement('div');
  cloud.className = 'portal-tags';
  const cloudTitle = document.createElement('span');
  cloudTitle.className = 'portal-tags-title';
  cloudTitle.textContent = '按主题浏览';
  cloud.append(cloudTitle);
  for (const [tag, notes] of [...tagMap()].sort((a, b) => b[1].length - a[1].length).slice(0, 18)) {
    const a = document.createElement('a');
    a.href = '/标签索引.html#' + encodeURIComponent('tag-' + tag);
    a.className = 'chip';
    a.textContent = tag;
    const count = document.createElement('span');
    count.className = 'cnt';
    count.textContent = notes.length;
    a.append(count);
    cloud.append(a);
  }
  portal.append(hero, cloud);
}
function renderTagIndex() {
  const entries = [...tagMap()].sort((a, b) => b[1].length - a[1].length);
  const multi = entries.filter(([, notes]) => notes.length > 1);
  const single = entries.filter(([, notes]) => notes.length === 1);
  const root = document.createElement('div');
  root.className = 'tag-index';
  const h1 = document.createElement('h1');
  h1.textContent = '标签索引';
  const intro = document.createElement('p');
  intro.className = 'tag-index-intro';
  intro.textContent = '共 ' + entries.length + ' 个标签、' + manifest.notes.length + ' 篇笔记。点标签跳到下面的笔记列表；只对应一篇笔记的标签统一列在最后。';
  root.append(h1, intro);

  const sectionTitle = text => {
    const h2 = document.createElement('h2');
    h2.className = 'tag-section-title';
    h2.textContent = text;
    return h2;
  };

  const cloud = document.createElement('div');
  cloud.className = 'tag-cloud';
  for (const [tag, notes] of multi) {
    const a = document.createElement('a');
    a.className = 'chip';
    a.href = '#' + encodeURIComponent('tag-' + tag);
    a.textContent = tag;
    const cnt = document.createElement('span');
    cnt.className = 'cnt';
    cnt.textContent = notes.length;
    a.append(cnt);
    cloud.append(a);
  }
  root.append(sectionTitle('标签云 · ' + multi.length), cloud);

  root.append(sectionTitle('标签明细'));
  for (const [tag, notes] of multi) {
    const details = document.createElement('details');
    details.className = 'tag-item';
    details.id = 'tag-' + tag;
    const summary = document.createElement('summary');
    const name = document.createElement('span');
    name.className = 'tag-name';
    name.textContent = tag;
    const cnt = document.createElement('span');
    cnt.className = 'cnt';
    cnt.textContent = notes.length;
    summary.append(name, cnt);
    details.append(summary);
    const ul = document.createElement('ul');
    for (const note of [...notes].sort((a, b) => String(b.updated || '').localeCompare(String(a.updated || '')))) {
      const li = document.createElement('li');
      li.append(makeLink(note));
      ul.append(li);
    }
    details.append(ul);
    root.append(details);
  }

  if (single.length) {
    root.append(sectionTitle('单篇标签 · ' + single.length));
    const list = document.createElement('p');
    list.className = 'tag-single';
    list.textContent = single.map(([tag]) => tag).join(' · ');
    root.append(list);
  }
  article.replaceChildren(root);
}

async function boot() {
  try {
    const response = await fetch('/index.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('目录索引读取失败');
    manifest = await response.json();
    resolver = createResolver(manifest);
    markdown = createMarkdown(resolver);
    $('#note-count').textContent = manifest.notes.length + ' 篇';
    tagCounts = new Map();
    for (const note of manifest.notes) {
      for (const tag of note.tags || []) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
    renderTree();
    setupLinkPreview();
    await navigate();
  } catch (error) { message(error.message + '，请刷新重试。'); }
}
boot();
if (['127.0.0.1', 'localhost'].includes(location.hostname)) {
  const updates = new EventSource('/_reader/events');
  updates.addEventListener('reload', () => location.reload());
  updates.onerror = () => updates.close();
}
