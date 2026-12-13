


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
      lbn_view_profile: 'Посмотреть профиль', lbn_no_profile: 'Профиль на сайте не привязан',
      lbn_rules_btn: 'Правила', lbn_updated_prefix: 'Обновлено:', lbn_rules_title: 'Правила начисления очков',
    });
    Object.assign(TRANSLATIONS.en, {
      lbn_pc_sub: 'Main tables for PC players', lbn_console: 'Consoles', lbn_console_sub: 'Table for console players',
      lbn_tab_main_sub: '(all categories)', lbn_points: 'Points', lbn_full: 'Full table', lbn_collapse: 'Collapse',
      lbn_soon: 'Coming soon!', lbn_soon_sub: 'The console table is in development.',
      lbn_empty: 'No data', lbn_need_update: 'This tab needs updated data — run update_lb.py.',
      lbn_view_profile: 'View profile', lbn_no_profile: 'Site profile is not linked',
      lbn_rules_btn: 'Rules', lbn_updated_prefix: 'Updated:', lbn_rules_title: 'Scoring rules',
    });
    TRANSLATIONS.ru.lb_title = 'Лидерборд'; TRANSLATIONS.en.lb_title = 'Leaderboards';
  }

  const tr = (key) => (typeof t === 'function' ? t(key) : key);
  const esc = window.LNShared.esc;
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

  const PROFILE_COLS = 'id,username,display_name,avatar_url,src_name,src_id,src_verified,title,country_code,badges,accent,role';
  const PROFILE_COLS_BASE = 'id,username,display_name,avatar_url,src_name,badges,accent,role';
  let siteProfiles = []; let siteProfileMap = new Map(); let siteProfilesLoading = null; let siteProfilesLoaded = false;
  const norm = (s) => String(s || '').trim().toLowerCase();
  const badgeName = (b) => ({ admin: 'ADMIN', mod: 'MOD', legend: 'LEGEND', founder: 'FOUNDER', verified: 'VERIFIED' }[String(b || '').toLowerCase()] || String(b || '').toUpperCase());
  async function loadSiteProfiles(force = false) {
    if (siteProfilesLoading && !force) return siteProfilesLoading;
    siteProfilesLoading = (async () => {
      if (!window.LNAuth) return [];
      const sb = await window.LNAuth.ready;
      if (!sb) return [];
      let rows = [];
      try {
        const r = await sb.from('profiles').select(PROFILE_COLS).limit(1000);
        if (r.error) throw r.error;
        rows = r.data || [];
      } catch (e) {
        const r = await sb.from('profiles').select(PROFILE_COLS_BASE).limit(1000);
        rows = r.data || [];
      }
      siteProfiles = rows;
      siteProfileMap = new Map();
      rows.forEach((p) => {
        if (p.src_id && !siteProfileMap.has('id:' + p.src_id)) siteProfileMap.set('id:' + p.src_id, p);
        const k = norm(p.src_name);
        if (k && !siteProfileMap.has(k)) siteProfileMap.set(k, p);
      });
      siteProfilesLoaded = true;
      return rows;
    })();
    try { return await siteProfilesLoading; } finally { setTimeout(() => { siteProfilesLoading = null; }, 100); }
  }
  function profileForName(name, sid) { return (sid && siteProfileMap.get('id:' + sid)) || siteProfileMap.get(norm(name)) || null; }
  function profileHref(p) { return p && p.username ? 'profile.html?u=' + encodeURIComponent(p.username) : ''; }
  function profileFlag(code) { return /^[a-z]{2}$/i.test(code || '') ? `https://flagcdn.com/w40/${String(code).toLowerCase()}.png` : ''; }

  const tip = el('div', 'lbn-player-tip'); tip.setAttribute('role', 'tooltip'); tip.setAttribute('aria-hidden', 'true'); document.body.append(tip);
  let tipShowTimer = null; let tipHideTimer = null; let tipAnchor = null;
  function clearTipTimers() { clearTimeout(tipShowTimer); clearTimeout(tipHideTimer); tipShowTimer = null; tipHideTimer = null; }
  function hideTip() { clearTipTimers(); tip.classList.remove('show'); tip.setAttribute('aria-hidden', 'true'); tipAnchor = null; }
  function positionTip(anchor) {
    const r = anchor.getBoundingClientRect(); tip.style.visibility = 'hidden'; tip.classList.add('show');
    const tw = tip.offsetWidth; const th = tip.offsetHeight;
    let top = r.bottom + 12; if (r.bottom + th + 12 > window.innerHeight && r.top - th - 12 > 8) top = r.top - th - 12;
    let left = r.left + Math.min(0, window.innerWidth - r.left - tw - 12); left = Math.max(12, Math.min(left, window.innerWidth - tw - 12));
    tip.style.left = Math.round(left) + 'px'; tip.style.top = Math.round(Math.max(8, top)) + 'px'; tip.style.visibility = '';
  }
  function renderTip(lbPlayer, profile) {
    tip.replaceChildren();
    const head = el('div', 'lbn-tip-head');
    const fl = profileFlag(profile && profile.country_code); if (fl) { const img = el('img', 'lbn-tip-flag'); img.src = fl; img.alt = ''; img.onerror = () => img.remove(); head.append(img); }
    const av = el('span', 'lbn-tip-ava'); const avSrc = (profile && profile.avatar_url) || lbPlayer.avatar;
    if (avSrc && /^https?:\/\//i.test(avSrc)) { const img = el('img'); img.src = avSrc; img.alt = ''; img.onerror = () => { img.remove(); av.append(svgEl(PERSON)); }; av.append(img); } else av.append(svgEl(PERSON));
    const meta = el('div', 'lbn-tip-meta'); meta.append(el('strong', 'lbn-tip-name', ((profile && (profile.display_name || profile.username)) || lbPlayer.name) + (profile && profile.src_verified ? ' ✓' : '')));
    if (profile && profile.title) meta.append(el('span', 'lbn-tip-title', profile.title));
    else if (!profile) meta.append(el('span', 'lbn-tip-title muted', tr('lbn_no_profile')));
    head.append(av, meta); tip.append(head);
    if (profile && profile.username) { const a = el('a', 'lbn-tip-btn', tr('lbn_view_profile')); a.href = profileHref(profile); tip.append(a); }
    const srcUrl = 'https://www.speedrun.com/user/' + encodeURIComponent((profile && profile.src_name) || lbPlayer.name);
    const src = el('a', 'lbn-tip-src', 'speedrun.com ↗'); src.href = srcUrl; src.target = '_blank'; src.rel = 'noopener'; tip.append(src);
  }
  function showTip(anchor, lbPlayer, profile) { clearTipTimers(); tipAnchor = anchor; tip.classList.remove('show'); renderTip(lbPlayer, profile); tipShowTimer = setTimeout(() => { positionTip(anchor); }, 250); }
  function keepTip() { clearTimeout(tipHideTimer); tipHideTimer = null; }
  function scheduleHideTip() { clearTimeout(tipShowTimer); tipShowTimer = null; clearTimeout(tipHideTimer); tipHideTimer = setTimeout(hideTip, 140); }
  tip.addEventListener('mouseenter', keepTip); tip.addEventListener('mouseleave', scheduleHideTip);
  document.addEventListener('scroll', hideTip, true); window.addEventListener('resize', hideTip);
  function bindTip(anchor, lbPlayer, profile) {
    anchor.addEventListener('mouseenter', () => showTip(anchor, lbPlayer, profile)); anchor.addEventListener('mouseleave', scheduleHideTip);
    anchor.addEventListener('focus', () => showTip(anchor, lbPlayer, profile)); anchor.addEventListener('blur', scheduleHideTip);
  }

  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

  
  function standings(rows, tab) {
    const list = []; let needsCats = false;
    for (const p of rows || []) {
      let v;
      if (!tab.cats) v = Number(p.points) || 0;
      else if (!p.cats) { needsCats = true; continue; }
      else v = tab.cats.reduce((s, c) => s + (Number(p.cats[c]) || 0), 0);
      v = Math.round(v * 10) / 10;
      if (v > 0) list.push({ name: String(p.name), sid: p.sid || '', avatar: p.avatar, v, det: p.det, keys: tab.cats });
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

  
  let runModal = null;
  const fmtTime = (s) => { s = Number(s); if (!s) return ''; const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); const x = s - h * 3600 - m * 60; const xs = (Math.round(x * 1000) / 1000).toString().replace(/^(\d)(\.|$)/, '0$1$2'); return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + xs; };
  const fmtPts = (n) => Number.isInteger(n) ? String(n) : n.toFixed(1);

  function renderUpdated() {
    const elDate = document.getElementById('lbn-updated');
    if (!elDate) return;
    const raw = window.LB_META && window.LB_META.updated;
    const d = raw ? new Date(raw) : null;
    if (!d || isNaN(d)) { elDate.hidden = true; return; }
    const ru = localStorage.getItem('siteLang') !== 'en';
    const p = (n) => String(n).padStart(2, '0');
    const date = ru ? `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}` : `${p(d.getMonth() + 1)}/${p(d.getDate())}/${d.getFullYear()}`;
    elDate.textContent = `${tr('lbn_updated_prefix')} ${date}`;
    elDate.hidden = false;
  }

  function rulesCalc(place, category) {
    let base;
    if (place <= 10) base = 1000 - (place - 1) * 50;
    else if (place <= 20) base = 550 - (place - 10) * 15;
    else base = Math.max(0, 400 - (place - 20) * 5);
    const mult = { any: 1, restricted: 0.7, dlc_any: place <= 3 ? 0.6 : 0.1, nomes: 0.45, hundred: 0.5, il: 0.2, dlc_il: place <= 3 ? 0.2 : 0.05, rope: place <= 10 ? 0.1 : 0.01 }[category];
    const x = base * mult;
    const m = x.toPrecision(17).match(/^(\d+)(?:\.(\d+))?$/);
    const frac = m[2] || '';
    let tenths = Number(m[1]) * 10 + Number(frac[0] || 0);
    const rest = Number((frac.slice(1) + '0000000000000000').slice(0, 16));
    if (rest > 5e15 || (rest === 5e15 && tenths % 2 === 1)) tenths += 1;
    return Math.max(2, tenths / 10);
  }

  function buildRulesModal() {
    const modal = document.getElementById('lbn-rules-modal');
    if (!modal) return;
    const ru = localStorage.getItem('siteLang') !== 'en';
    const txt = ru ? {
      base: 'Базовая формула', mult: 'Множители категорий и вкладки', place: 'Место', baseCol: 'База',
      included: 'Входит во вкладку', main: 'Main', all: 'Main (все категории)',
      formula: 'Очки за категорию = max(2.0; округлить(база(место) × множитель; 1 знак)). За любой результат в категории начисляется минимум 2.0 очка.',
      bases: ['1–10: 1000 − (место − 1) × 50 (от 1000 до 550)', '11–20: 550 − (место − 10) × 15 (от 535 до 400)', '21+: max(0; 400 − (место − 20) × 5) (от 395 до 0)'],
      cats: [
        ['Any%', '×1.0', 'Any% + Any% Restricted'],
        ['Any% Restricted', '×0.7', 'Any% + Any% Restricted'],
        ['Any% All DLC', '×0.6 (1–3) / ×0.1 (4+)', 'Any% All DLC + DLC ILs'],
        ['All Nomes / Statues', '×0.45', 'All Nomes / All Statues + 100%'],
        ['100%', '×0.5', 'All Nomes / All Statues + 100%'],
        ['IL (5 уровней)', '×0.2', 'Main'],
        ['DLC IL (3 уровня)', '×0.2 (1–3) / ×0.05 (4+)', 'Any% All DLC + DLC ILs'],
        ['Rope%', '×0.1 (1–10) / ×0.01 (11+)', 'Main'],
      ],
      notesTitle: 'Как считаются результаты',
      notes: [
        'Учитываются подтверждённые (verified) соло-забеги на speedrun.com. От каждого игрока в каждой категории засчитывается только его лучшее время.',
        'Равные времена делят одно место и получают одинаковые очки (например: 1, 2, 2, 4).',
        'Вкладка Main суммирует все категории, включая IL и Rope%. IL и Rope% входят только в общий зачёт Main.',
        'Консольные забеги считаются отдельно и попадают только в таблицу «Консоли». В ПК-таблицу попадают забеги на ПК или без указанной платформы.',
        'Русскоязычная таблица — выборка игроков из мировой (места и очки мировые, не пересчитываются). Список игроков ведётся вручную.',
        'Обновление данных происходит автоматически каждые 6 часов. Время забега и ссылка на видео доступны при раскрытии строки игрока.',
      ],
    } : {
      base: 'Base formula', mult: 'Category multipliers and tabs', place: 'Place', baseCol: 'Base',
      included: 'Included in tab', main: 'Main', all: 'Main (all categories)',
      formula: 'Category points = max(2.0; round(base(place) × multiplier; 1 decimal)). Any entry in a category earns at least 2.0 points.',
      bases: ['1–10: 1000 − (place − 1) × 50 (1000 down to 550)', '11–20: 550 − (place − 10) × 15 (535 down to 400)', '21+: max(0; 400 − (place − 20) × 5) (395 down to 0)'],
      cats: [
        ['Any%', '×1.0', 'Any% + Any% Restricted'],
        ['Any% Restricted', '×0.7', 'Any% + Any% Restricted'],
        ['Any% All DLC', '×0.6 (1–3) / ×0.1 (4+)', 'Any% All DLC + DLC ILs'],
        ['All Nomes / Statues', '×0.45', 'All Nomes / All Statues + 100%'],
        ['100%', '×0.5', 'All Nomes / All Statues + 100%'],
        ['IL (5 levels)', '×0.2', 'Main'],
        ['DLC IL (3 levels)', '×0.2 (1–3) / ×0.05 (4+)', 'Any% All DLC + DLC ILs'],
        ['Rope%', '×0.1 (1–10) / ×0.01 (11+)', 'Main'],
      ],
      notesTitle: 'How results are counted',
      notes: [
        'Verified solo runs on speedrun.com are counted. Only the fastest run of each player per category is used.',
        'Equal times share the same place and points (e.g. 1, 2, 2, 4).',
        'The Main tab sums all categories, including IL and Rope%. IL and Rope% count towards Main only.',
        'Console runs are ranked separately and appear only in the Consoles table. The PC table includes PC runs or runs with no platform set.',
        'The Russian table is a manually curated subset of the World table (World places and points are kept as is).',
        'Data updates automatically every 6 hours. Run time and video link are shown when you expand a player row.',
      ],
    };
    const cols = [['any', 'Any%'], ['restricted', 'Restricted'], ['dlc_any', 'DLC Any'], ['nomes', 'Nomes'], ['hundred', '100%'], ['il', 'IL'], ['dlc_il', 'DLC IL'], ['rope', 'Rope%']];
    const places = [1, 2, 3, 4, 5, 10, 11, 20, 30, 50, 99, 100];

    modal.innerHTML = `
      <div class="lbn-rules-shell">
        <div class="lbn-rules-head">
          <h2 id="lbn-rules-title">${esc(tr('lbn_rules_title'))}</h2>
          <button class="lbn-rules-close" id="lbn-rules-close" type="button" aria-label="${esc(tr('modal_ok'))}">×</button>
        </div>
        <div class="lbn-rules-body">
          <p class="lbn-rules-formula">${esc(txt.formula)}</p>
          <h3>${esc(txt.base)}</h3>
          <ul class="lbn-rules-bases">${txt.bases.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
          <div class="lbn-rules-scroll">
            <table class="lbn-rules-table">
              <thead><tr><th>${esc(txt.place)}</th><th>${esc(txt.baseCol)}</th>${cols.map(c => `<th>${esc(c[1])}</th>`).join('')}</tr></thead>
              <tbody>${places.map((p, idx) => {
                const base = p <= 10 ? 1000 - (p - 1) * 50 : p <= 20 ? 550 - (p - 10) * 15 : Math.max(0, 400 - (p - 20) * 5);
                const label = idx === places.length - 1 ? '100+' : String(p);
                return `<tr><td>${label}</td><td>${base}</td>${cols.map(c => `<td>${fmtPts(rulesCalc(p, c[0]))}</td>`).join('')}</tr>`;
              }).join('')}</tbody>
            </table>
          </div>
          <h3>${esc(txt.mult)}</h3>
          <div class="lbn-rules-scroll">
            <table class="lbn-rules-table">
              <thead><tr><th>${ru ? 'Категория' : 'Category'}</th><th>${ru ? 'Множитель' : 'Multiplier'}</th><th>${esc(txt.included)}</th></tr></thead>
              <tbody>${txt.cats.map(c => `<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td><td>${esc(c[2])}</td></tr>`).join('')}</tbody>
            </table>
          </div>
          <h3>${esc(txt.notesTitle)}</h3>
          <ul class="lbn-rules-notes">${txt.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
        </div>
      </div>`;
    modal.querySelector('#lbn-rules-close').addEventListener('click', () => modal.close());
  }

  function initRulesModal() {
    const modal = document.getElementById('lbn-rules-modal');
    const openBtn = document.getElementById('lbn-rules-open');
    if (!modal || !openBtn) return;
    openBtn.addEventListener('click', () => { buildRulesModal(); modal.showModal(); });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  }
  function openRun(it) {
    if (!runModal) { runModal = document.createElement('dialog'); runModal.className = 'lbn-run-modal'; document.body.append(runModal); runModal.addEventListener('click', (e) => { if (e.target === runModal) runModal.close(); }); runModal.addEventListener('close', () => runModal.replaceChildren()); }
    const head = el('div', 'lbn-run-head'); const ttl = el('div', 'lbn-run-titles');
    ttl.append(el('h3', null, it.name), el('p', null, [it.who, it.t ? fmtTime(it.t) : '', it.place ? '#' + it.place : ''].filter(Boolean).join(' · ')));
    const x = el('button', 'lbn-run-close', '×'); x.type = 'button'; x.addEventListener('click', () => runModal.close()); head.append(ttl, x);
    const body = el('div', 'lbn-run-body'); const emb = window.LNVideoEmbed ? window.LNVideoEmbed(it.v) : null;
    if (emb) { const f = document.createElement('iframe'); f.src = emb; f.allowFullscreen = true; f.allow = 'fullscreen; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin'; body.append(f); }
    else body.append(el('p', 'lbn-run-note', (localStorage.getItem('siteLang') === 'en') ? 'This video can’t be embedded — open it on the original site.' : 'Это видео нельзя встроить — откройте его на исходном сайте.'));
    const foot = el('div', 'lbn-run-foot');
    const link = (href, text) => { if (!href || !/^https:\/\//i.test(href)) return; const a = el('a', 'lbn-run-link', text); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; foot.append(a); };
    link(it.v, (localStorage.getItem('siteLang') === 'en') ? 'Open video ↗' : 'Открыть видео ↗'); link(it.w, 'speedrun.com ↗');
    runModal.replaceChildren(head, body, foot); if (!runModal.open) runModal.showModal();
  }

  function detailNode(p) {
    const box = el('div', 'lbn-det');
    const items = [];
    for (const [k, arr] of Object.entries(p.det || {})) {
      if (p.keys && !p.keys.includes(k)) continue;
      for (const d of arr) items.push({ k, l: d.l, name: CAT_NAMES[k] + (d.l ? ': ' + d.l : ''), place: d.p, pts: d.pts, t: d.t, v: d.v, w: d.w, who: p.name });
    }
    
    const IL_ORDER = [/prison/i, /lair/i, /kitchen/i, /guest/i, /lady|ladies|quarters/i];
    const DLC_ORDER = [/depths/i, /hideaway/i, /residence/i];
    const idx = (list, name) => { const i = list.findIndex((r) => r.test(name || '')); return i < 0 ? 99 : i; };
    const grp = (it) => (it.k === 'il' ? 1 : it.k === 'dlc_il' ? 2 : 0);
    const sub = (it) => (it.k === 'il' ? idx(IL_ORDER, it.l) : it.k === 'dlc_il' ? idx(DLC_ORDER, it.l) : -it.pts);
    items.sort((a, b) => grp(a) - grp(b) || sub(a) - sub(b));
    items.forEach((it, n) => {
      const r = el('div', 'lbn-det-row'); r.style.setProperty('--d', Math.min(n, 14));
      r.append(el('span', 'lbn-det-cat', it.name), el('span', 'lbn-det-time', it.t ? fmtTime(it.t) : ''), el('span', 'lbn-det-place', it.place ? '#' + it.place : ''), el('span', 'lbn-det-pts', '+' + fmt(it.pts)));
      if (it.v || it.w) { r.classList.add('playable'); r.tabIndex = 0; r.setAttribute('role', 'button'); const open = () => openRun(it); r.addEventListener('click', open); r.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }); }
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
    const profile = profileForName(p.name, p.sid);
    const name = el('span', 'lbn-name');
    const ava = avatarNode(p); name.append(ava);
    let nameText;
    if (profile && profile.username) { nameText = el('a', 'lbn-name-text lbn-profile-link', profile.display_name || profile.username); nameText.href = profileHref(profile); }
    else { nameText = el('span', 'lbn-name-text', p.name); nameText.tabIndex = 0; nameText.setAttribute('role', 'link'); }
    nameText.addEventListener('click', (e) => { e.stopPropagation(); if (profile && profile.username) location.href = profileHref(profile); else showTip(nameText, p, profile); });
    nameText.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && profile && profile.username) { e.preventDefault(); location.href = profileHref(profile); } });
    name.append(nameText);
    if (profile && Array.isArray(profile.badges) && profile.badges.length) {
      const badgeBox = el('span', 'lbn-mini-badges');
      profile.badges.slice(0, 2).forEach((b) => { const badge = el('a', 'lbn-mini-badge', badgeName(b)); badge.href = profileHref(profile); badge.addEventListener('click', (e) => e.stopPropagation()); badgeBox.append(badge); bindTip(badge, p, profile); });
      name.append(badgeBox);
    }
    bindTip(ava, p, profile); bindTip(nameText, p, profile);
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
      chev.addEventListener('click', (e) => { e.stopPropagation(); opened.has(id) ? opened.delete(id) : opened.add(id); sync(); });
      const wrap = el('div', 'lbn-det-wrap'); const inner = el('div', 'lbn-det-in'); inner.append(det); wrap.append(inner);
      item.append(wrap); sync();
    }
    return item;
  }

  
  function renderBoard(board, moreBtn, key, result) {
    hideTip();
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
    renderTabs('lbn-tabs', state.tab); renderTabs('lbn-co-tabs', state.coTab); renderPC(); renderConsole(); renderUpdated();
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

  renderUpdated();
  initRulesModal();
  render();
  loadSiteProfiles().then((rows) => { if (rows.length || siteProfilesLoaded) render(); }).catch(() => {});
  setInterval(() => loadSiteProfiles(true).then(() => render()).catch(() => {}), 300000);
})();