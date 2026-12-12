(function () {
  const SB_URL = 'https://fcrpmlvjdcjbpbxzfuog.supabase.co';
  const SB_KEY = 'sb_publishable_Yjj7ZNCtuR59rPcEqx3uqQ_yN01LwDC';
  const LIB = 'supabase.min.js';
  const CACHE_KEY = 'ln_auth_cache_v1';
  const L = {
    ru: { login: 'Войти', logout: 'Выйти', profile: 'Мой профиль' },
    en: { login: 'Log in', logout: 'Log out', profile: 'My profile' },
  };
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const tt = (k) => (L[lang()] || L.ru)[k];

  let sb = null; let session = null; let profile = null; let lastError = null;
  const listeners = [];
  let refreshPromise = null;
  let explicitLogout = false;
  const DISCORD = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.077.077 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/></svg>';

  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + ms)), ms))]);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) {} };
  const readCache = () => { try { const c = JSON.parse(lsGet(CACHE_KEY)); return (c && c.uid) ? c : null; } catch (e) { return null; } };

  function writeCache(s, p) {
    try {
      const prev = readCache() || {};
      const meta = (s && s.user && s.user.user_metadata) || {};
      const name = (p && (p.display_name || p.username)) || meta.full_name || meta.name || prev.name || 'user';
      const avatar = (p && p.avatar_url) || meta.avatar_url || prev.avatar || null;
      const row = (p && typeof p === 'object' && p.id) ? p : prev.row || null;
      lsSet(CACHE_KEY, JSON.stringify({ uid: s.user.id, name: String(name), avatar: avatar || null, row, ts: Date.now() }));
    } catch (e) {}
  }

  function profileCache() {
    const c = readCache();
    return (c && c.row && c.uid && c.row.id === c.uid) ? c.row : null;
  }

  function readStoredSession() {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !/^sb-.*-auth-token$/.test(k)) continue;
        const raw = JSON.parse(localStorage.getItem(k));
        const s = raw && (raw.currentSession || raw);
        if (s && s.user && s.user.id) return { user: { id: s.user.id, user_metadata: s.user.user_metadata || {} } };
      }
    } catch (e) {}
    return null;
  }

  function cacheSession() {
    const c = readCache();
    if (!c) return null;
    return { user: { id: c.uid, user_metadata: { full_name: c.name, avatar_url: c.avatar } }, __cached: true };
  }

  function notify() {
    try { render(); } catch (e) {}
    listeners.forEach((f) => { try { f(); } catch (e) {} });
  }

  try { if (/[?&]error/.test(location.search)) history.replaceState(null, '', location.pathname); } catch (e) {}

  const ready = new Promise((resolve) => {
    const go = () => {
      try {
        sb = window.supabase.createClient(SB_URL, SB_KEY, {
          auth: { flowType: 'pkce', persistSession: true, detectSessionInUrl: true, autoRefreshToken: true, lock: async (n, t, fn) => await fn() }
        });
      } catch (e) { sb = null; lastError = String(e); }
      resolve(sb);
    };
    if (window.supabase) return go();
    const s = document.createElement('script');
    s.src = LIB;
    s.onload = go;
    s.onerror = () => { lastError = 'lib load failed'; resolve(null); };
    document.head.append(s);
  });

  function loadProfile() {
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      try {
        if (!sb || !session) return;
        let data = null;
        for (let a = 1; a <= 3; a++) {
          try {
            const r = await withTimeout(sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle(), 15000);
            data = r.data; lastError = null;
            break;
          } catch (e) {
            lastError = (e && e.message) ? e.message : String(e);
            if (a < 3) await sleep(a === 1 ? 1000 : 3000);
          }
        }
        profile = data || null;
        writeCache(session, profile);
      } finally {
        refreshPromise = null;
        notify();
      }
    })();
    return refreshPromise;
  }

  async function login() {
    if (!sb) return;
    await sb.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: location.origin + location.pathname } });
  }

  async function logout() {
    explicitLogout = true;
    lsDel(CACHE_KEY);
    if (sb) { try { await withTimeout(sb.auth.signOut(), 5000); } catch (e) {} }
    session = null; profile = null; notify();
  }

  let slot = null;
  function render() {
    const host = document.querySelector('.nav-controls');
    if (!host) return;
    if (!slot) { slot = document.createElement('div'); slot.className = 'auth-slot'; host.append(slot); }
    slot.replaceChildren();
    if (!session) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'auth-btn'; b.innerHTML = DISCORD;
      const sp = document.createElement('span'); sp.textContent = tt('login');
      b.append(sp); b.addEventListener('click', login); slot.append(b); return;
    }
    const c = readCache();
    const meta = session.user.user_metadata || {};
    const name = (profile && (profile.display_name || profile.username)) || meta.full_name || meta.name || (c && c.name) || 'user';
    const av = (profile && profile.avatar_url) || meta.avatar_url || (c && c.avatar) || null;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'auth-user'; b.setAttribute('aria-haspopup', 'true');
    const img = document.createElement('span'); img.className = 'auth-ava';
    if (av && /^https:\/\//.test(av)) { const i = document.createElement('img'); i.src = av; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => i.remove(); img.append(i); }
    else img.textContent = String(name).charAt(0).toUpperCase();
    const nm = document.createElement('span'); nm.className = 'auth-name'; nm.textContent = name;
    b.append(img, nm);
    const menu = document.createElement('div'); menu.className = 'auth-menu';
    const a = document.createElement('a'); a.href = 'profile.html'; a.textContent = tt('profile');
    const o = document.createElement('button'); o.type = 'button'; o.textContent = tt('logout'); o.addEventListener('click', logout);
    menu.append(a, o); slot.append(b, menu);
    b.addEventListener('click', (e) => { e.stopPropagation(); slot.classList.toggle('open'); });
  }

  document.addEventListener('click', () => slot && slot.classList.remove('open'));
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(render, 60); });

  session = cacheSession();
  render();

  ready.then(async () => {
    if (!sb) { session = null; render(); return; }
    let s = null;
    try { s = (await withTimeout(sb.auth.getSession(), 10000)).data.session; }
    catch (e) { s = readStoredSession(); lastError = 'getSession: ' + ((e && e.message) || e); }
    if (s) {
      session = s;
      writeCache(s, null);
      notify();
      loadProfile();
    } else {
      session = null;
      if (explicitLogout) lsDel(CACHE_KEY);
      render();
    }
    sb.auth.onAuthStateChange((ev, s2) => {
      if (ev === 'INITIAL_SESSION') return;
      if (ev === 'SIGNED_OUT') {
        if (explicitLogout) { session = null; profile = null; }
        notify();
        return;
      }
      session = s2;
      if (s2) { writeCache(s2, null); notify(); loadProfile(); }
      else { session = null; notify(); }
    });
  });

  window.LNAuth = {
    ready, login, logout, render,
    sb: () => sb, session: () => session, profile: () => profile, profileCache,
    reloadProfile: loadProfile,
    lastError: () => lastError,
    storedSession: readStoredSession,
    onChange: (f) => { listeners.push(f); return () => { const i = listeners.indexOf(f); if (i >= 0) listeners.splice(i, 1); }; },
  };
})();
