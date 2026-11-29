


(function () {
  const root = document.getElementById('lbn-root');
  if (!root) return;

  const PREVIEW = 5; 

  
  const TABS = [
    { id: 'main',  label: 'Main',                                  subKey: 'lbn_tab_main_sub', cats: null },
    { id: 'any',   label: 'Any% +\nAny% Restricted',               cats: ['any', 'restricted'] },
    { id: 'nomes', label: 'All Nomes /\nAll Statues + 100%',       cats: ['nomes', 'hundred'] },
    { id: 'dlc',   label: 'Any% All DLC +\nDLC ILs',               cats: ['dlc_any', 'dlc_il'] },
  ];

  
  if (typeof TRANSLATIONS !== 'undefined') {
    Object.assign(TRANSLATIONS.ru, {
      lbn_pc_sub: 'Основные таблицы для ПК-игроков', lbn_console: 'Консоли', lbn_console_sub: 'Таблица для игроков на консолях',
      lbn_tab_main_sub: '(все категории)', lbn_points: 'Очки', lbn_full: 'Полная таблица', lbn_collapse: 'Свернуть',
      lbn_soon: 'Скоро будет доступна!', lbn_soon_sub: 'Таблица для консолей находится в разработке.',
      lbn_empty: 'Нет данных', lbn_need_update: 'Для этой вкладки нужны обновлённые данные — запусти update_lb.py.',
    });
    Object.assign(TRANSLATIONS.en, {
      lbn_pc_sub: 'Main tables for PC players', lbn_console: 'Consoles', lbn_console_sub: 'Table for console players',
      lbn_tab_main_sub: '(all categories)', lbn_points: 'Points', lbn_full: 'Full table', lbn_collapse: 'Collapse',
      lbn_soon: 'Coming soon!', lbn_soon_sub: 'The console table is in development.',
      lbn_empty: 'No data', lbn_need_update: 'This tab needs updated data — run update_lb.py.',
    });
    TRANSLATIONS.ru.lb_title = 'Лидерборд'; TRANSLATIONS.en.lb_title = 'Leaderboards';
  }

  const tr = (key) => (typeof t === 'function' ? t(key) : key);
  const state = { src: 'world', tab: 'main', coTab: 'main', expanded: { pc: false, co: false } };

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const svgEl = (inner, cls) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    if (cls) s.setAttribute('class', cls);
    s.innerHTML = inner; return s;
  };
  const CROWN = '<path fill="currentColor" d="M2 5l4.5 5L12 3l5.5 7L22 5l-2 14H4L2 5z"/>';
  const PERSON = '<path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>';
  const GAMEPAD = '<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-3.9 3.2l-1.5 7A3 3 0 0 0 4.2 19a3 3 0 0 0 2.4-1.2l1.6-2.3h7.6l1.6 2.3A3 3 0 0 0 19.8 19a3 3 0 0 0 2.9-3.8l-1.5-7A4 4 0 0 0 17.3 5z"/></g>';

  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

  
  function standings(rows, tab) {
    const list = []; let needsCats = false;
    for (const p of rows || []) {
      let v;
      if (!tab.cats) v = Number(p.points) || 0;
      else if (!p.cats) { needsCats = true; continue; }
      else v = tab.cats.reduce((s, c) => s + (Number(p.cats[c]) || 0), 0);
      v = Math.round(v * 10) / 10;
      if (v > 0) list.push({ name: String(p.name), avatar: p.avatar, v, det: p.det, keys: tab.cats });
    }
    list.sort((a, b) => b.v - a.v || a.name.localeCompare(b.name));
    let rank = 0;
    list.forEach((r, i) => { if (i === 0 || r.v !== list[i - 1].v) rank = i + 1; r.rank = rank; });
    return { list, needsCats };
  }

  function avatarNode(p) {
    const wrap = el('span', 'lbn-ava');
    if (p.avatar && /^https?:\/\//i.test(p.avatar)) {
      const img = document.createElement('img');
      img.src = p.avatar; img.alt = ''; img.loading = 'lazy';
      img.addEventListener('error', () => { img.remove(); wrap.append(svgEl(PERSON)); });
      wrap.append(img);
    } else wrap.append(svgEl(PERSON));
    return wrap;
  }

  const CAT_NAMES = { any: 'Any%', restricted: 'Any% Restricted', nomes: 'All Nomes / Statues', hundred: '100%', dlc_any: 'Any% All DLC', rope: 'Rope%', il: 'IL', dlc_il: 'DLC IL' };
  const opened = new Set();
  let animNext = false; 

  
  function detailNode(p) {
    const box = el('div', 'lbn-det');
    const items = [];
    for (const [k, arr] of Object.entries(p.det || {})) {
      if (p.keys && !p.keys.includes(k)) continue;
      for (const d of arr) items.push({ k, l: d.l, name: CAT_NAMES[k] + (d.l ? ': ' + d.l : ''), place: d.p, pts: d.pts });
    }
    
    const IL_ORDER = [/prison/i, /lair/i, /kitchen/i, /guest/i, /lady|ladies|quarters/i];
    const DLC_ORDER = [/depths/i, /hideaway/i, /residence/i];
    const idx = (list, name) => { const i = list.findIndex((r) => r.test(name || '')); return i < 0 ? 99 : i; };
    const grp = (it) => (it.k === 'il' ? 1 : it.k === 'dlc_il' ? 2 : 0);
    const sub = (it) => (it.k === 'il' ? idx(IL_ORDER, it.l) : it.k === 'dlc_il' ? idx(DLC_ORDER, it.l) : -it.pts);
    items.sort((a, b) => grp(a) - grp(b) || sub(a) - sub(b));
    items.forEach((it, n) => {
      const r = el('div', 'lbn-det-row'); r.style.setProperty('--d', Math.min(n, 14));
      r.append(el('span', 'lbn-det-cat', it.name), el('span', 'lbn-det-place', it.place ? '#' + it.place : ''), el('span', 'lbn-det-pts', '+' + fmt(it.pts)));
      box.append(r);
    });
    return box;
  }

  function rowNode(p, i, key) {
    const item = el('div', 'lbn-item');
    const row = el('div', 'lbn-row');
    item.append(row);
    if (p.rank <= 3) item.classList.add('top-' + p.rank);
    const rank = el('span', 'lbn-rank');
    if (p.rank <= 3) rank.append(svgEl(CROWN, 'lbn-rank-crown'));
    rank.append(el('b', null, String(p.rank)));
    const name = el('span', 'lbn-name'); name.append(avatarNode(p), el('span', 'lbn-name-text', p.name));
    row.append(rank, name, el('span', 'lbn-pts', fmt(p.v)));
    row.style.setProperty('--i', Math.min(i, 8));
    if (p.det && Object.keys(p.det).length) {
      const id = key + '|' + p.name;
      const chev = el('button', 'lbn-chev'); chev.type = 'button'; chev.setAttribute('aria-label', 'details');
      chev.append(svgEl('<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'));
      name.append(chev);
      row.classList.add('has-det');
      const det = detailNode(p);
      const sync = () => { const on = opened.has(id); item.classList.toggle('open', on); chev.setAttribute('aria-expanded', on); };
      row.addEventListener('click', () => { opened.has(id) ? opened.delete(id) : opened.add(id); sync(); });
      const wrap = el('div', 'lbn-det-wrap'); const inner = el('div', 'lbn-det-in'); inner.append(det); wrap.append(inner);
      item.append(wrap); sync();
    }
    return item;
  }

  
  function renderBoard(board, moreBtn, key, result) {
    board.replaceChildren();
    moreBtn.hidden = true;
    if (result.needsCats && !result.list.length) { board.append(el('p', 'lbn-note', tr('lbn_need_update'))); return; }
    if (!result.list.length) { board.append(el('p', 'lbn-note', tr('lbn_empty'))); return; }

    const head = el('div', 'lbn-row lbn-row-head');
    head.append(el('span', 'lbn-rank', '#'), el('span', 'lbn-name', tr('th_player')), el('span', 'lbn-pts', tr('lbn_points')));
    const rowsBox = el('div', 'lbn-rows');
    const expanded = state.expanded[key];
    rowsBox.classList.toggle('expanded', expanded);
    if (animNext) { rowsBox.classList.add('swap'); animNext = false; }
    (expanded ? result.list : result.list.slice(0, PREVIEW)).forEach((p, i) => rowsBox.append(rowNode(p, i, key)));
    board.append(head, rowsBox);

    if (result.list.length > PREVIEW) {
      moreBtn.hidden = false;
      moreBtn.replaceChildren(el('span', null, expanded ? tr('lbn_collapse') : tr('lbn_full')), el('span', 'lbn-more-arrow', expanded ? '↑' : '→'));
    }
  }

  function renderTabs(boxId, cur) {
    const box = document.getElementById(boxId);
    box.replaceChildren();
    for (const tab of TABS) {
      const b = el('button', 'lbn-tab'); b.type = 'button'; b.dataset.id = tab.id; b.setAttribute('role', 'tab');
      b.append(el('span', 'lbn-tab-main', tab.label));
      if (tab.subKey) b.append(el('span', 'lbn-tab-sub', tr(tab.subKey)));
      const on = tab.id === cur;
      b.classList.toggle('active', on); b.setAttribute('aria-selected', on);
      box.append(b);
    }
  }

  function renderPC() {
    const rows = state.src === 'ru' ? window.RU_DATA : window.WORLD_DATA;
    const tab = TABS.find((x) => x.id === state.tab) || TABS[0];
    renderBoard(document.getElementById('lbn-pc-board'), document.getElementById('lbn-pc-more'), 'pc', standings(rows, tab));
  }

  function renderConsole() {
    const board = document.getElementById('lbn-co-board');
    const more = document.getElementById('lbn-co-more');
    const data = window.CONSOLE_DATA;
    if (Array.isArray(data) && data.length) { renderBoard(board, more, 'co', standings(data, TABS.find((x) => x.id === state.coTab) || TABS[0])); return; }
    
    board.replaceChildren(); more.hidden = true;
    const box = el('div', 'lbn-soon');
    box.append(svgEl(GAMEPAD, 'lbn-soon-icon'), el('h3', null, tr('lbn_soon')), el('p', null, tr('lbn_soon_sub')));
    board.append(box);
  }

  function render() {
    
    const active = document.querySelector('.lbn-src-btn.active');
    if (active) state.src = active.dataset.lb;
    renderTabs('lbn-tabs', state.tab); renderTabs('lbn-co-tabs', state.coTab); renderPC(); renderConsole();
  }

  document.getElementById('lbn-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.lbn-tab'); if (!b) return;
    animNext = true; state.tab = b.dataset.id; renderTabs('lbn-tabs', state.tab); renderPC();
  });
  document.getElementById('lbn-co-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.lbn-tab'); if (!b) return;
    animNext = true; state.coTab = b.dataset.id; renderTabs('lbn-co-tabs', state.coTab); renderConsole();
  });
  document.querySelectorAll('.lbn-src-btn').forEach((btn) => btn.addEventListener('click', () => {
    document.querySelectorAll('.lbn-src-btn').forEach((x) => x.classList.toggle('active', x === btn));
    animNext = true; state.src = btn.dataset.lb; renderPC();
  }));
  for (const [id, key, fn] of [['lbn-pc-more', 'pc', renderPC], ['lbn-co-more', 'co', renderConsole]]) {
    document.getElementById(id).addEventListener('click', () => { animNext = true; state.expanded[key] = !state.expanded[key]; fn(); });
  }

  
  const grid = document.getElementById('lbn-grid');
  function setOpen(which) {
    grid.dataset.open = which;
    document.getElementById('lbn-pc').classList.toggle('collapsed', which !== 'pc');
    document.getElementById('lbn-console').classList.toggle('collapsed', which !== 'co');
  }
  grid.querySelectorAll('.lbn-strip').forEach((b) => b.addEventListener('click', () => setOpen(b.dataset.open)));
  setOpen('pc');
  setTimeout(() => root.classList.add('lbn-ready'), 1500); 

  
  const prev = window.refreshAllContent;
  window.refreshAllContent = function (l) { if (prev) prev(l); render(); };

  render();
})();