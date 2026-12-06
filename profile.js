(function () {
  const root = document.getElementById('pf-root');
  if (!root) return;

  const T = {
    ru: { login: 'Войдите, чтобы увидеть свой профиль', loginBtn: 'Войти через Discord', notFound: 'Профиль не найден', edit: 'Редактировать', done: 'Готово', save: 'Сохранить', saved: 'Сохранено ✓', err: 'Ошибка: ', taken: 'Этот ник уже занят', bad: 'Ник: 3–24 символа, латиница, цифры, _ . -', 
      name: 'Отображаемое имя', username: 'Ник (в ссылке профиля)', bio: 'О себе', accent: 'Цвет акцента', banner: 'Баннер', bannerUrl: 'Своя картинка баннера (https://…)', avatar: 'Ссылка на аватар (https://…) — пусто = из Discord',
      frame: 'Рамка аватара', src: 'Ник на speedrun.com', pts: 'Очки', world: 'Мировая таблица', place: 'место', noPts: 'Укажи ник на speedrun.com, чтобы увидеть очки', since: 'На сайте с ', customize: 'Кастомизация', preview: 'Так тебя видят другие', https: 'Ссылка должна начинаться с https://', empty: 'Пока ничего не написано.' },
    en: { login: 'Log in to see your profile', loginBtn: 'Log in with Discord', notFound: 'Profile not found', edit: 'Edit', done: 'Done', save: 'Save', saved: 'Saved ✓', err: 'Error: ', taken: 'This username is taken', bad: 'Username: 3–24 chars, letters, digits, _ . -',
      name: 'Display name', username: 'Username (in profile link)', bio: 'About me', accent: 'Accent color', banner: 'Banner', bannerUrl: 'Custom banner image (https://…)', avatar: 'Avatar link (https://…) — empty = from Discord',
      frame: 'Avatar frame', src: 'speedrun.com name', pts: 'Points', world: 'World table', place: 'place', noPts: 'Add your speedrun.com name to see points', since: 'Member since ', customize: 'Customization', preview: 'This is how others see you', https: 'Link must start with https://', empty: 'Nothing written yet.' },
  };
  const lang = () => { try { return localStorage.getItem('siteLang') || 'ru'; } catch (e) { return 'ru'; } };
  const tr = (k) => (T[lang()] || T.ru)[k];

  const BANNERS = {
    dark: 'linear-gradient(135deg,#2a2d35,#0e0f12)', gold: 'linear-gradient(135deg,#5a4510,#1a1405)', violet: 'linear-gradient(135deg,#3b2a6b,#120c24)',
    ocean: 'linear-gradient(135deg,#0f4c5c,#071a22)', crimson: 'linear-gradient(135deg,#6b1f2a,#1a0709)', forest: 'linear-gradient(135deg,#1f4d2e,#08160c)', dusk: 'linear-gradient(135deg,#6b3a1f,#2b1230)',
  };
  const FRAMES = ['none', 'ring', 'glow', 'dash', 'spin'];
  const SWATCHES = ['#f2c230', '#ff6b6b', '#ff9f43', '#2ecc71', '#1abc9c', '#3498db', '#9b59b6', '#ff78c4', '#e5e7eb'];
  const BADGES = { admin: ['Админ', 'Admin'], mod: ['Модератор', 'Moderator'], legend: ['Легенда', 'Legend'], founder: ['Основатель', 'Founder'], verified: ['Верифицирован', 'Verified'] };

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const httpsUrl = (s) => typeof s === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(s);
  const hex = (s) => (/^#[0-9a-fA-F]{6}$/.test(s) ? s : '#f2c230');

  let sb = null; let me = null; let own = null; let shown = null; let editing = false; let draft = null; let notice = '';

  
  function points(nick) {
    if (!nick) return null;
    const rows = (window.WORLD_DATA || []).slice().sort((a, b) => b.points - a.points);
    const i = rows.findIndex((r) => String(r.name).toLowerCase() === nick.toLowerCase());
    return i < 0 ? null : { pts: rows[i].points, place: i + 1 };
  }

  
  function card(p) {
    const w = el('article', 'pf-card'); w.style.setProperty('--pf', hex(p.accent));
    const ban = el('div', 'pf-banner');
    ban.style.background = BANNERS[p.banner_preset] || BANNERS.dark;
    if (httpsUrl(p.banner_url)) { const i = el('img'); i.src = p.banner_url; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => i.remove(); ban.append(i); }
    ban.append(el('div', 'pf-banner-shade'));
    const head = el('div', 'pf-head');
    const frame = FRAMES.includes(p.frame) ? p.frame : 'none';
    const ava = el('div', 'pf-ava frame-' + frame);
    const inner = el('div', 'pf-ava-in');
    if (httpsUrl(p.avatar_url)) { const i = el('img'); i.src = p.avatar_url; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => { i.remove(); inner.textContent = (p.display_name || p.username || '?').charAt(0).toUpperCase(); }; inner.append(i); }
    else inner.textContent = (p.display_name || p.username || '?').charAt(0).toUpperCase();
    ava.append(inner);
    const ti = el('div', 'pf-titles');
    ti.append(el('h1', 'pf-name', p.display_name || p.username), el('span', 'pf-user', '@' + p.username));
    head.append(ava, ti);
    const bd = el('div', 'pf-badges');
    (p.badges || []).forEach((b) => bd.append(el('span', 'pf-badge', BADGES[b] ? BADGES[b][lang() === 'en' ? 1 : 0] : b)));
    if (bd.children.length) head.append(bd);

    const body = el('div', 'pf-body');
    const bio = el('p', 'pf-bio', p.bio || tr('empty')); if (!p.bio) bio.classList.add('muted'); body.append(bio);
    const st = el('div', 'pf-stats');
    const pt = points(p.src_name);
    const s1 = el('div', 'pf-stat'); s1.append(el('span', 'pf-stat-l', tr('pts')), el('b', null, pt ? String(pt.pts) : '—'), el('small', null, pt ? tr('world') + ' · #' + pt.place : tr('noPts')));
    st.append(s1);
    if (p.src_name) { const s2 = el('a', 'pf-stat pf-link'); s2.href = 'https://www.speedrun.com/user/' + encodeURIComponent(p.src_name); s2.target = '_blank'; s2.rel = 'noopener'; s2.append(el('span', 'pf-stat-l', 'speedrun.com'), el('b', null, p.src_name), el('small', null, '↗')); st.append(s2); }
    body.append(st);
    if (p.created_at) body.append(el('p', 'pf-since', tr('since') + new Date(p.created_at).toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ru-RU')));
    w.append(ban, head, body);
    return w;
  }

  
  function field(label, input) { const f = el('label', 'pf-field'); f.append(el('span', null, label), input); return f; }
  function editor() {
    const box = el('section', 'pf-edit');
    box.append(el('h2', 'pf-edit-title', tr('customize')));
    const bind = (input, key, max) => { input.value = draft[key] || ''; if (max) input.maxLength = max; input.addEventListener('input', () => { draft[key] = input.value; refreshPreview(); }); return input; };
    box.append(field(tr('name'), bind(el('input'), 'display_name', 40)));
    box.append(field(tr('username'), bind(el('input'), 'username', 24)));
    const ta = el('textarea'); ta.rows = 4; box.append(field(tr('bio'), bind(ta, 'bio', 500)));
    box.append(field(tr('src'), bind(el('input'), 'src_name', 40)));

    const acc = el('div', 'pf-field'); acc.append(el('span', null, tr('accent')));
    const row = el('div', 'pf-swatches');
    const color = el('input'); color.type = 'color'; color.value = hex(draft.accent);
    SWATCHES.forEach((c) => { const b = el('button', 'pf-sw'); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', c); b.addEventListener('click', () => { draft.accent = c; color.value = c; refreshPreview(); }); row.append(b); });
    color.addEventListener('input', () => { draft.accent = color.value; refreshPreview(); }); row.append(color); acc.append(row); box.append(acc);

    const bn = el('div', 'pf-field'); bn.append(el('span', null, tr('banner')));
    const bg = el('div', 'pf-presets');
    Object.keys(BANNERS).forEach((k) => { const b = el('button', 'pf-preset'); b.type = 'button'; b.style.background = BANNERS[k]; b.setAttribute('aria-label', k); b.addEventListener('click', () => { draft.banner_preset = k; refreshPreview(); }); bg.append(b); });
    bn.append(bg); box.append(bn);
    box.append(field(tr('bannerUrl'), bind(el('input'), 'banner_url')));
    box.append(field(tr('avatar'), bind(el('input'), 'avatar_url')));

    const fr = el('div', 'pf-field'); fr.append(el('span', null, tr('frame')));
    const fl = el('div', 'pf-frames');
    FRAMES.forEach((k) => { const b = el('button', 'pf-frame-b', k); b.type = 'button'; b.addEventListener('click', () => { draft.frame = k; refreshPreview(); }); fl.append(b); });
    fr.append(fl); box.append(fr);

    const msg = el('p', 'pf-msg'); msg.id = 'pf-msg'; msg.textContent = notice;
    const save = el('button', 'pf-save', tr('save')); save.type = 'button'; save.addEventListener('click', doSave);
    box.append(msg, save);
    return box;
  }

  function refreshPreview() { const slot = document.getElementById('pf-card-slot'); if (slot) slot.replaceChildren(card(draft)); }

  async function doSave() {
    const msg = document.getElementById('pf-msg');
    const d = draft;
    if (!/^[A-Za-z0-9_.-]{3,24}$/.test(d.username || '')) { msg.textContent = tr('bad'); return; }
    for (const k of ['avatar_url', 'banner_url']) if (d[k] && !httpsUrl(d[k])) { msg.textContent = tr('https'); return; }
    const patch = { username: d.username, display_name: (d.display_name || '').trim() || null, bio: (d.bio || '').trim() || null, src_name: (d.src_name || '').trim() || null,
      accent: hex(d.accent), banner_preset: BANNERS[d.banner_preset] ? d.banner_preset : 'dark', frame: FRAMES.includes(d.frame) ? d.frame : 'none',
      banner_url: d.banner_url || null, avatar_url: d.avatar_url || null };
    msg.textContent = '…';
    const { error } = await sb.from('profiles').update(patch).eq('id', me.user.id);
    if (error) { msg.textContent = error.code === '23505' ? tr('taken') : tr('err') + error.message; return; }
    own = { ...own, ...patch }; shown = own; notice = tr('saved');
    try { localStorage.setItem('ln_auth_cache_v1', JSON.stringify({ uid: me.user.id, name: own.display_name || own.username || 'user', avatar: own.avatar_url || null, row: own, ts: Date.now() })); } catch (e) {}
    if (window.LNAuth) window.LNAuth.reloadProfile();
    if (patch.username !== new URLSearchParams(location.search).get('u') && new URLSearchParams(location.search).get('u')) history.replaceState(null, '', 'profile.html?u=' + encodeURIComponent(patch.username));
    render();
  }

  function loginView() {
    const b = el('div', 'pf-empty'); b.append(el('p', null, tr('login')));
    const btn = el('button', 'pf-save', tr('loginBtn')); btn.type = 'button'; btn.addEventListener('click', () => window.LNAuth && window.LNAuth.login()); b.append(btn);
    root.replaceChildren(b);
  }

  function render() {
    if (!shown) return;
    const isOwn = me && own && shown.id === own.id;
    const wrap = el('div', 'pf-layout' + (editing ? ' editing' : ''));
    const left = el('div', 'pf-left');
    if (isOwn) {
      const top = el('div', 'pf-bar');
      const b = el('button', 'pf-edit-btn', editing ? tr('done') : tr('edit')); b.type = 'button';
      b.addEventListener('click', () => { editing = !editing; draft = { ...own }; notice = ''; render(); });
      top.append(b); if (editing) top.append(el('span', 'pf-hint', tr('preview'))); left.append(top);
    }
    const slot = el('div'); slot.id = 'pf-card-slot'; slot.append(card(editing ? draft : shown)); left.append(slot);
    wrap.append(left);
    if (isOwn && editing) wrap.append(editor());
    root.replaceChildren(wrap);
  }

  async function init() {
    const fail = (m) => root.replaceChildren(el('p', 'pf-empty', tr('err') + m));
    const timer = setTimeout(() => { if (!shown && !document.querySelector('.pf-layout') && !document.querySelector('.pf-empty')) fail('timeout'); }, 8000);
    try { await init2(); } catch (e) { fail(e && e.message ? e.message : String(e)); }
    clearTimeout(timer);
  }
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

  function applyOwn(p) {
    if (!p || !me) return;
    own = p;
    if (!editing && (!shown || shown.id === p.id)) { shown = p; render(); }
  }
  if (window.LNAuth) window.LNAuth.onChange(() => {
    const s = window.LNAuth.session();
    if (s) { me = s; applyOwn(window.LNAuth.profile() || window.LNAuth.profileCache()); return; }
    // Живой сессии нет, но токены на диске есть (сбой сети/refresh) — оставляем кэшированный вид
    if (window.LNAuth.storedSession && window.LNAuth.storedSession()) { applyOwn(window.LNAuth.profileCache()); return; }
    // Токенов нет, но кэш личности есть (например, supabase затирает токен при сбое) —
    // свой профиль всё равно показываем из кэша; loginView только если кэша нет совсем.
    const cc2 = (function () { try { return JSON.parse(localStorage.getItem('ln_auth_cache_v1')); } catch (e) { return null; } })();
    if (cc2 && cc2.uid) {
      me = me || { user: { id: cc2.uid, user_metadata: { full_name: cc2.name, avatar_url: cc2.avatar } }, __cached: true };
      applyOwn(window.LNAuth.profileCache());
      return;
    }
    if (me) { me = null; own = null; if (!editing) { shown = null; loginView(); } }
  });

  function currentMe() {
    return (window.LNAuth && window.LNAuth.session())
      || (window.LNAuth && window.LNAuth.storedSession ? window.LNAuth.storedSession() : null)
      || (function () { try { const c = JSON.parse(localStorage.getItem('ln_auth_cache_v1')); return (c && c.uid) ? { user: { id: c.uid, user_metadata: { full_name: c.name, avatar_url: c.avatar } }, __cached: true } : null; } catch (e) { return null; } })();
  }
  function renderFromCache() {
    try {
      const m = currentMe(); if (!m) return false;
      const u = new URLSearchParams(location.search).get('u');
      if (u) return false;
      const row = window.LNAuth && window.LNAuth.profileCache ? window.LNAuth.profileCache() : null;
      if (row && row.id === m.user.id) { me = m; own = row; shown = row; render(); return true; }
      const c = JSON.parse(localStorage.getItem('ln_auth_cache_v1') || 'null');
      if (c && c.uid === m.user.id) { me = m; shown = { id: c.uid, display_name: c.name, username: '', avatar_url: c.avatar || null }; own = shown; render(); return true; }
    } catch (e) {}
    return false;
  }
  renderFromCache();

  async function init() {
    const fail = (m) => root.replaceChildren(el('p', 'pf-empty', tr('err') + m));
    const timer = setTimeout(() => { if (!shown && !document.querySelector('.pf-layout') && !document.querySelector('.pf-empty')) fail('timeout'); }, 10000);
    try { await init2(); } catch (e) { fail(e && e.message ? e.message : String(e)); }
    clearTimeout(timer);
  }
  async function init2() {
    sb = await (window.LNAuth ? window.LNAuth.ready : Promise.resolve(null));
    if (!sb) { root.replaceChildren(el('p', 'pf-empty', tr('err') + 'supabase')); return; }
    const u = new URLSearchParams(location.search).get('u');
    me = currentMe();
    if (!u && me) {
      // 1) Мгновенный полный рендер из кэша — сеть вообще не участвует
      const cachedRow = window.LNAuth.profileCache ? window.LNAuth.profileCache() : null;
      if (cachedRow && cachedRow.id === me.user.id) { own = cachedRow; shown = cachedRow; render(); }
      else { const cc = (function(){ try { return JSON.parse(localStorage.getItem('ln_auth_cache_v1')); } catch (e) { return null; } })(); if (cc && cc.uid === me.user.id) { shown = { id: cc.uid, display_name: cc.name, username: '', avatar_url: cc.avatar || null }; render(); } }
      // 2) Фоновое обновление + подписка: onChange сам вызовет applyOwn и перерисует
      window.LNAuth.reloadProfile();
      return;
    }
    if (u) {
      let r;
      try { r = await withTimeout(sb.from('profiles').select('*').eq('username', u).maybeSingle(), 15000); }
      catch (e) { root.replaceChildren(el('p', 'pf-empty', tr('err') + 'timeout')); return; }
      shown = r.data;
      if (!shown) { root.replaceChildren(el('p', 'pf-empty', tr('notFound'))); return; }
    } else if (me) shown = own;
    else { loginView(); return; }
    if (!shown) { root.replaceChildren(el('p', 'pf-empty', tr('notFound'))); return; }
    render();
  }
  let uid; window.LNAuth && window.LNAuth.onChange(() => { const c = window.LNAuth.session(); const id = c ? c.user.id : null; if (uid === undefined) { uid = id; return; } if (id !== uid) location.reload(); });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(() => (shown ? render() : (!me && loginView())), 80); });
  init();
})();
