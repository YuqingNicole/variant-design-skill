// Kept self-contained: the preview server serializes this function into HTML.
export function liveBrowser(config) {
  if (!document.body) { document.addEventListener('DOMContentLoaded', () => liveBrowser(config), { once: true }); return; }
  if (window.__variantLiveBrowser) return;
  window.__variantLiveBrowser = true;
  const zh = config.language === 'zh', embedded = window.parent !== window && !!config.variant;
  const text = (en, cn) => zh ? cn : en;
  const actions = ['vary subtle', 'vary strong', 'shuffle layout', 'remix colors', 'polish'];
  const actionNames = zh ? ['轻微变化', '大胆变化', '重排布局', '调整配色', '精修'] : actions;
  const origin = window.location.origin, prefix = config.apiPrefix || '/__variant_live__';
  const host = document.createElement('div');
  host.dataset.variantLive = embedded ? 'picker' : 'panel';
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  const root = host.attachShadow({ mode: 'open' });
  document.body.append(host);
  function el(tag, attrs = {}, content, parent = root) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    if (content !== undefined) node.textContent = String(content);
    parent.append(node); return node;
  }
  const style = el('style');
  style.textContent = `
    :host{font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;color:#202b28;color-scheme:light}
    *{box-sizing:border-box}button,input,textarea,select{font:inherit}button,a,input,textarea,select{pointer-events:auto}
    button{border:1px solid #cbd5cc;border-radius:7px;background:#fff;color:#263d2f;padding:8px 12px;cursor:pointer;min-height:40px}
    button:hover{background:#eef3ee}button:disabled{opacity:.5;cursor:not-allowed}button[aria-pressed=true],.primary{background:#345c46;color:#fff;border-color:#345c46}
    button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #57956d;outline-offset:3px}
    [hidden]{display:none!important}.outline{position:fixed;border:2px solid #345c46;background:#345c4610;pointer-events:none;display:none}
    .outline-label{position:absolute;left:-2px;bottom:100%;padding:3px 7px;background:#345c46;color:#fff;font-size:14px;white-space:nowrap}
    .panel{pointer-events:auto;position:fixed;right:16px;bottom:16px;width:420px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 32px);overflow:auto;background:#f8faf7;border:1px solid #cbd5cc;border-radius:12px;box-shadow:0 8px 32px #14291a30}
    .bar{display:flex;align-items:center;gap:8px;padding:10px 12px}.bar strong{font-size:16px}.bar .connection{flex:1;color:#53645a;font-size:14px}.body{padding:0 14px 14px;border-top:1px solid #dde2dc}
    .row{display:flex;gap:10px}.row>*{flex:1;min-width:0}label{display:block;font-size:14px;font-weight:550;margin-top:12px}select,textarea{display:block;width:100%;border:1px solid #bac8bd;border-radius:6px;background:#fff;color:#202b28;padding:8px;margin-top:5px}textarea{resize:vertical;min-height:76px}
    p{margin:9px 0;font-size:14px}.muted{color:#53645a}.notice{padding:10px 0}.notice code{font:14px ui-monospace,monospace;background:#eaf2eb;padding:3px 5px}.notice button{margin-left:8px}
    .submit{display:flex;gap:8px;margin-top:12px}.submit .primary{flex:1}.status{min-height:21px;overflow-wrap:anywhere}.error{color:#9b3029}.results{margin-top:12px;padding-top:12px;border-top:1px solid #dde2dc}.choices{display:flex;gap:6px;margin:8px 0}.choices button{flex:1}
    iframe{display:block;width:100%;height:260px;border:1px solid #cbd5cc;background:#fff;border-radius:6px}.result-actions{display:flex;gap:8px;margin-top:10px}.result-actions button{flex:1}a{color:#345c46;text-underline-offset:3px;font-size:14px}.collapsed{width:auto}.collapsed .connection{max-width:160px}
    @media(max-width:480px){.panel{right:12px;bottom:12px}.bar{gap:6px}.bar button{padding:7px 9px}.connection{font-size:14px}}
    @media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
  `;
  const outline = el('div', { class: 'outline', 'aria-hidden': 'true' });
  const outlineLabel = el('span', { class: 'outline-label' }, '', outline);
  let picking = false, hovered = null;
  function setPicker(enabled) {
    picking = !!enabled;
    if (!picking) { hovered = null; outline.style.display = 'none'; }
    if (!embedded) {
      pick.setAttribute('aria-pressed', String(picking));
      pick.textContent = picking ? text('Cancel picking', '退出选择') : text('Pick region', '选区域');
      for (const frame of document.querySelectorAll('iframe')) {
        try { if (new URL(frame.src, location.href).origin === origin) frame.contentWindow.postMessage({ type: 'variant-live', event: 'picker', enabled: picking }, origin); } catch {}
      }
    }
  }
  function positionOutline() {
    if (!picking || !hovered?.isConnected) { outline.style.display = 'none'; return; }
    const r = hovered.getBoundingClientRect();
    Object.assign(outline.style, { display: 'block', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    outlineLabel.textContent = hovered.getAttribute('data-zone') || '';
  }
  document.addEventListener('pointermove', event => {
    if (!picking || event.composedPath().includes(host)) return;
    hovered = event.target instanceof Element ? event.target.closest('[data-zone]') : null;
    positionOutline();
  }, true);
  document.addEventListener('click', event => {
    if (!picking || event.composedPath().includes(host)) return;
    const target = event.target instanceof Element ? event.target.closest('[data-zone]') : null;
    if (!target?.getAttribute('data-zone')) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const zone = target.getAttribute('data-zone');
    if (embedded) window.parent.postMessage({ type: 'variant-live', event: 'selected', variant: config.variant, zone }, origin);
    else selectZone(config.variant || variant.value, zone);
    setPicker(false);
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picking) {
      event.preventDefault(); setPicker(false);
      if (embedded) window.parent.postMessage({ type: 'variant-live', event: 'cancel-picker' }, origin);
      else pick.focus();
    }
  }, true);
  addEventListener('scroll', positionOutline, true);
  addEventListener('resize', positionOutline);
  if (embedded) {
    addEventListener('message', event => {
      if (event.origin !== origin || event.source !== window.parent || event.data?.type !== 'variant-live') return;
      if (event.data.event === 'picker') setPicker(event.data.enabled === true);
    });
    window.parent.postMessage({ type: 'variant-live', event: 'ready', variant: config.variant }, origin);
    return;
  }

  const panel = el('section', { class: 'panel', 'aria-label': text('Variant Live Mode', '方向实时调整') });
  const bar = el('div', { class: 'bar' }, undefined, panel);
  el('strong', {}, 'Live', bar);
  const connection = el('span', { class: 'connection', 'data-live-connection': '' }, text('Connecting…', '连接中…'), bar);
  const pick = el('button', { type: 'button', 'aria-pressed': 'false', 'data-live-pick': '' }, text('Pick region', '选区域'), bar);
  const toggle = el('button', { type: 'button', 'aria-expanded': 'true', 'aria-controls': 'live-controls', 'aria-label': text('Collapse Live panel', '收起 Live 面板') }, '−', bar);
  const body = el('div', { class: 'body', id: 'live-controls' }, undefined, panel);
  const dockStyle = document.createElement('style');
  dockStyle.dataset.variantLive = 'layout';
  dockStyle.textContent = '@media(min-width:1100px){body[data-variant-live-docked]{padding-right:var(--variant-live-padding)!important}}';
  if (config.variant === null) document.head.append(dockStyle);
  function syncPanelLayout() {
    if (config.variant !== null) return;
    document.body.removeAttribute('data-variant-live-docked');
    if (!body.hidden) {
      const padding = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.setProperty('--variant-live-padding', `${padding + 452}px`);
      document.body.setAttribute('data-variant-live-docked', '');
    }
  }
  addEventListener('resize', syncPanelLayout);
  const notice = el('div', { class: 'notice', 'data-live-agent-notice': '' }, undefined, body);
  const noticeText = el('p', {}, text('An agent must poll to generate real variants. In your coding agent, type:', '需要 Agent 轮询后才能生成真实版本。在编程 Agent 中输入：'), notice);
  el('code', {}, 'live mode', notice);
  const copy = el('button', { type: 'button', 'data-live-copy': '' }, text('Copy', '复制'), notice);
  const targetRow = el('div', { class: 'row' }, undefined, body);
  function field(parent, label, tag, id) {
    const holder = el('div', {}, undefined, parent);
    el('label', { for: id }, label, holder);
    return el(tag, { id }, undefined, holder);
  }
  const variant = field(targetRow, text('Direction', '方向'), 'select', 'live-variant');
  const zone = field(targetRow, text('Region', '区域'), 'select', 'live-zone');
  const action = field(body, text('Action', '操作'), 'select', 'live-action');
  actions.forEach((value, index) => el('option', { value }, actionNames[index], action));
  const instruction = field(body, text('Describe the change (optional)', '描述改动（选填）'), 'textarea', 'live-instruction');
  instruction.maxLength = 2000;
  instruction.placeholder = text('Keep the content and identity; explore the chosen region.', '保留内容与设计身份，探索所选区域。');
  const submitRow = el('div', { class: 'submit' }, undefined, body);
  const generate = el('button', { type: 'button', class: 'primary', 'data-live-generate': '' }, text('Generate 3 variants', '生成三个版本'), submitRow);
  const undo = el('button', { type: 'button', 'data-live-undo': '' }, text('Undo', '撤销'), submitRow);
  generate.disabled = undo.disabled = true;
  const status = el('p', { class: 'status muted', role: 'status', 'aria-live': 'polite', 'data-live-status': '' }, '', body);
  const results = el('section', { class: 'results', hidden: '', 'aria-label': text('Generated alternatives', '生成的备选版本') }, undefined, body);
  const historyLabel = el('label', { for: 'live-request' }, text('Request', '请求'), results);
  const history = el('select', { id: 'live-request' }, undefined, results);
  const resultStatus = el('p', { 'data-live-result-status': '' }, '', results);
  const tabs = el('div', { class: 'choices', 'aria-label': text('Choose preview', '选择预览') }, undefined, results);
  const preview = el('iframe', { title: text('Alternative preview', '备选版本预览'), 'data-live-preview': '' }, undefined, results);
  const open = el('a', { target: '_blank', rel: 'noopener noreferrer', hidden: '' }, text('Open this preview ↗', '单独打开此预览 ↗'), results);
  const resultActions = el('div', { class: 'result-actions' }, undefined, results);
  const accept = el('button', { type: 'button', class: 'primary', 'data-live-accept': '' }, text('Accept this alternative', '接受当前版本'), resultActions);
  const discard = el('button', { type: 'button', 'data-live-discard': '' }, text('Discard', '放弃'), resultActions);
  el('p', { class: 'muted' }, text('Accept updates this direction. It does not pick the final direction.', '接受会更新当前方向，不会将其选为最终方向。'), results);
  let state = { variants: {}, requests: [], agentConnected: false }, currentId = null, choice = 1;
  let busy = false, online = false, refreshPromise = null, previousVersions = null, previewKey = '', viewedRequestKey = '', scopedRequestId = null;
  const labels = {
    queued: text('Queued — waiting for agent', '已排队，等待 Agent'), generating: text('Agent is generating…', 'Agent 正在生成…'),
    ready: text('Three alternatives are ready', '三个备选版本已就绪'), accepted: text('Accepted', '已接受'),
    discarded: text('Discarded', '已放弃'), error: text('Generation failed', '生成失败')
  };
  function message(value, error = false) { status.textContent = value; status.classList.toggle('error', error); }
  function options(select, entries, selected) {
    const signature = JSON.stringify(entries);
    if (select.dataset.options !== signature) {
      select.replaceChildren(); entries.forEach(([value, label]) => el('option', { value }, label, select));
      select.dataset.options = signature;
    }
    if (entries.some(([value]) => value === selected)) select.value = selected;
  }
  function updateZones(selected = zone.value) {
    const zones = state.variants[variant.value]?.zones || [];
    const entries = [['', text('Whole direction', '整个方向')], ...zones.map(value => [value, value])];
    if (selected && !zones.includes(selected)) entries.push([selected, `${selected} ${text('(unavailable)', '（当前不可用）')}`]);
    options(zone, entries, selected);
    for (const option of zone.options) option.disabled = !!option.value && !zones.includes(option.value);
  }
  function selectZone(direction, name) {
    if (!state.variants[direction]) return;
    variant.value = direction; render(); updateZones(name); render();
    if (!state.variants[direction].zones.includes(name)) message(text('This region is not available in the current state.', '当前状态中不存在这个区域。'), true);
    else message(text(`Selected ${direction} / ${name}`, `已选择 ${direction} / ${name}`));
    setPicker(false); body.hidden = false; toggle.textContent = '−'; toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', text('Collapse Live panel', '收起 Live 面板')); panel.classList.remove('collapsed');
    syncPanelLayout();
    instruction.focus();
  }
  function currentRequest() { return state.requests.find(request => request.id === currentId); }
  function safeUrl(value) {
    try { const url = new URL(value, location.href); return url.origin === origin && /^https?:$/.test(url.protocol) ? url.href : null; } catch { return null; }
  }
  function variantPath(id) {
    const entry = state.variants[id]?.entry;
    if (!entry) return null;
    return new URL(/\.[jt]sx$/.test(entry) ? `_preview/${id}.html` : entry, new URL(config.comparisonPath || '/_compare.html', location.href)).pathname;
  }
  function renderRequest() {
    const requests = state.requests.filter(request => request.variant === variant.value);
    const previous = currentRequest();
    if (!currentId || (previous && previous.variant !== variant.value) || (!previous && !busy)) currentId = requests.at(-1)?.id || null;
    results.hidden = !currentRequest();
    options(history, requests.map(request => [request.id, `${request.zone || text('Whole direction', '整个方向')} · ${labels[request.status] || request.status}`]), currentId);
    history.hidden = historyLabel.hidden = requests.length < 2;
    const request = currentRequest();
    if (!request) { scopedRequestId = null; return; }
    if (scopedRequestId !== request.id) {
      updateZones(request.zone || '');
      if (actions.includes(request.action)) action.value = request.action;
      scopedRequestId = request.id;
    }
    const requestKey = `${request.id}:${request.status}`;
    if (viewedRequestKey !== requestKey) {
      choice = request.status === 'accepted' && [1, 2, 3].includes(request.acceptedChoice) ? request.acceptedChoice : 1;
      viewedRequestKey = requestKey;
    }
    resultStatus.textContent = request.error ? `${labels[request.status] || request.status}: ${typeof request.error === 'string' ? request.error : JSON.stringify(request.error)}` : labels[request.status] || request.status;
    const available = ['ready', 'accepted'].includes(request.status);
    const choices = available && Array.isArray(request.choices) ? request.choices.filter(item => [1, 2, 3].includes(item.id) && safeUrl(item.url)) : [];
    tabs.hidden = !available;
    if (!choices.some(item => item.id === choice)) choice = choices[0]?.id || 1;
    const tabSignature = JSON.stringify(choices.map(item => [item.id, item.label]));
    if (tabs.dataset.signature !== tabSignature) {
      tabs.replaceChildren(); tabs.dataset.signature = tabSignature;
      for (const item of choices) {
        const button = el('button', { type: 'button', 'data-live-choice': item.id }, item.label || `${text('Option', '版本')} ${item.id}`, tabs);
        button.addEventListener('click', () => { choice = item.id; renderRequest(); });
      }
    }
    for (const button of tabs.children) button.setAttribute('aria-pressed', String(Number(button.dataset.liveChoice) === choice));
    const selected = choices.find(item => item.id === choice), nextKey = selected ? `${request.id}:${request.readyAt || ''}:${choice}:${selected.url}` : '';
    if (nextKey !== previewKey) {
      if (selected) { preview.src = safeUrl(selected.url); open.href = safeUrl(selected.url); }
      else { preview.removeAttribute('src'); open.removeAttribute('href'); }
      previewKey = nextKey;
    }
    preview.hidden = open.hidden = !selected;
    accept.disabled = busy || !online || request.status !== 'ready' || !selected;
    discard.disabled = busy || !online || ['accepted', 'discarded'].includes(request.status);
  }
  function render() {
    const selected = variant.value || config.variant;
    options(variant, Object.keys(state.variants).filter(id => ['A', 'B', 'C'].includes(id)).map(id => [id, id]), selected);
    variant.disabled = !!config.variant;
    updateZones();
    notice.hidden = online && state.agentConnected;
    noticeText.textContent = online ? text('An agent must poll to generate real variants. In your coding agent, type:', '需要 Agent 轮询后才能生成真实版本。在编程 Agent 中输入：') : text('Cannot reach the local Live service. Restart it, then continue in your coding agent:', '无法连接本地 Live 服务。请重新启动，再在编程 Agent 中继续：');
    connection.textContent = !online ? text('Connection lost', '连接已断开') : state.agentConnected ? text('Agent connected', 'Agent 已连接') : text('Agent required', '需要 Agent');
    renderRequest();
    generate.disabled = busy || !online || !state.variants[variant.value] || (!!zone.value && !state.variants[variant.value].zones.includes(zone.value));
    undo.disabled = busy || !online || !state.variants[variant.value];
  }
  async function api(path, payload) {
    const response = await fetch(prefix + path, payload === undefined ? { cache: 'no-store', credentials: 'same-origin' } : {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Variant-Live-Token': config.token }, body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(typeof data.error === 'string' ? data.error : data.error?.message || data.message || `${response.status} ${response.statusText}`);
    return data;
  }
  function refreshFrames(versions) {
    if (!previousVersions) { previousVersions = versions; return; }
    for (const id of Object.keys(versions)) {
      if (previousVersions[id] === undefined || previousVersions[id] === versions[id]) continue;
      if (config.variant === id) { location.reload(); return; }
      const targetPath = variantPath(id);
      if (!targetPath) continue;
      for (const frame of document.querySelectorAll('iframe')) {
        try {
          const url = new URL(frame.src, location.href);
          if (url.origin === origin && url.pathname === targetPath) { url.searchParams.set('live-version', String(versions[id])); frame.src = url.href; }
        } catch {}
      }
    }
    previousVersions = versions;
  }
  function refresh() {
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      try {
        const next = await api('/state');
        if (!next || !next.variants || typeof next.variants !== 'object' || !Array.isArray(next.requests)) throw new Error(text('Invalid Live state.', 'Live 状态格式错误。'));
        online = true; state = next; render(); refreshFrames(Object.fromEntries(Object.entries(state.variants).map(([id, value]) => [id, value.version])));
      } catch (error) { online = false; render(); message(error.message, true); }
    })().finally(() => { refreshPromise = null; });
    return refreshPromise;
  }
  async function mutate(path, payload, success) {
    busy = true; render();
    try { const response = await api(path, payload); if (response.id && path === '/request') { currentId = response.id; choice = 1; } message(success); if (refreshPromise) await refreshPromise; await refresh(); }
    catch (error) { message(error.message, true); }
    finally { busy = false; render(); }
  }
  pick.addEventListener('click', () => { setPicker(!picking); if (picking) message(text('Click a marked region, or choose one from Region. Escape cancels.', '点击标记区域，或从区域列表选择。按 Esc 退出。')); });
  toggle.addEventListener('click', () => {
    body.hidden = !body.hidden; toggle.textContent = body.hidden ? '+' : '−'; toggle.setAttribute('aria-expanded', String(!body.hidden));
    toggle.setAttribute('aria-label', body.hidden ? text('Expand Live panel', '展开 Live 面板') : text('Collapse Live panel', '收起 Live 面板'));
    panel.classList.toggle('collapsed', body.hidden); if (body.hidden) setPicker(false);
    syncPanelLayout();
  });
  variant.addEventListener('change', () => { currentId = null; updateZones(''); render(); });
  zone.addEventListener('change', render);
  history.addEventListener('change', () => { currentId = history.value; choice = 1; render(); });
  generate.addEventListener('click', () => mutate('/request', { variant: variant.value, zone: zone.value || null, action: action.value, instruction: instruction.value.trim() }, text('Request queued. The agent will generate three alternatives.', '请求已排队，Agent 将生成三个备选版本。')));
  accept.addEventListener('click', () => { const request = currentRequest(); if (request?.status === 'ready') mutate(`/requests/${encodeURIComponent(request.id)}/accept`, { choice }, text('Alternative accepted; final direction remains unselected.', '已接受此版本，最终方向选择保持不变。')); });
  discard.addEventListener('click', () => { const request = currentRequest(); if (request) mutate(`/requests/${encodeURIComponent(request.id)}/discard`, {}, text('Request discarded.', '已放弃此请求。')); });
  undo.addEventListener('click', () => mutate('/undo', { variant: variant.value }, text('Last change undone.', '已撤销上一次改动。')));
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('live mode'); message(text('Copied: live mode', '已复制：live mode')); }
    catch { message(text('Select and copy the command: live mode', '请选择并复制命令：live mode')); }
  });
  addEventListener('message', event => {
    if (event.origin !== origin || event.data?.type !== 'variant-live') return;
    const frame = [...document.querySelectorAll('iframe')].find(item => item.contentWindow === event.source);
    if (!frame) return;
    let frameUrl;
    try { frameUrl = new URL(frame.src, location.href); if (frameUrl.origin !== origin) return; } catch { return; }
    const data = event.data;
    if (data.event === 'ready') frame.contentWindow.postMessage({ type: 'variant-live', event: 'picker', enabled: picking }, origin);
    if (data.event === 'cancel-picker') setPicker(false);
    if (data.event === 'selected' && picking && ['A', 'B', 'C'].includes(data.variant) && frameUrl.pathname === variantPath(data.variant) && typeof data.zone === 'string') selectZone(data.variant, data.zone);
  });
  syncPanelLayout(); refresh();
  const timer = setInterval(refresh, 1000);
  addEventListener('pagehide', () => clearInterval(timer), { once: true });
}
