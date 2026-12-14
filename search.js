(function () {
  const root = document.querySelector('[data-search]');
  if (!root) return;

  const input = root.querySelector('input');
  const list = root.querySelector('[data-results]');
  const { esc, getLangVal } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е');
  const stem = (s) => s.length >= 5 ? s.slice(0, Math.max(4, s.length - 2)) : s;

  const L = {
    ru: { relevance: 'Релевантность', date: 'По дате', name: 'По имени', page: 'Раздел', term: 'Термин', guide: 'Гайд', file: 'Файл', news: 'Новость', player: 'Игрок', profile: 'Профиль', hof: 'Зал славы', empty: 'Ничего не найдено', pts: 'Очки' },
    en: { relevance: 'Relevance', date: 'Newest', name: 'A–Z', page: 'Page', term: 'Term', guide: 'Guide', file: 'File', news: 'News', player: 'Player', profile: 'Profile', hof: 'Hall of Fame', empty: 'Nothing found', pts: 'Points' },
  };
  const tr = (k) => (L[lang()] || L.ru)[k];

  let sortMode = 'relevance';
  let active = -1;
  let items = [];
  let db = { terms: null, guides: null, files: null, news: null, hof: null, profiles: null };
  let loadedRemote = false;

  function readCache(key) {
    try { const c = JSON.parse(sessionStorage.getItem(key)); return Array.isArray(c) ? c : null; } catch (e) { return null; }
  }

  function loadBoardScript(src, globalName) {
    return new Promise((resolve) => {
      if (window[globalName]) return resolve(window[globalName]);
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve(window[globalName] || []);
      s.onerror = () => resolve([]);
      document.head.append(s);
    });
  }

  function buildItems() {
    const l = lang();
    const out = [
      { kind: 'page', title: t('nav_home'), desc: 'LN1HUB', url: 'index.html', text: '' },
      { kind: 'page', title: t('nav_lb'), desc: t('nav_lb_desc'), url: 'leaderboard.html', text: '' },
      { kind: 'page', title: t('nav_kb'), desc: t('nav_kb_desc'), url: 'kb.html', text: '' },
      { kind: 'page', title: t('tab_terms'), desc: t('kb2_terms_desc').replace(/\n/g, ' '), url: 'terms.html', text: '' },
      { kind: 'page', title: t('tab_guides'), desc: t('kb2_guides_desc').replace(/\n/g, ' '), url: 'guides.html', text: '' },
      { kind: 'page', title: t('tab_files'), desc: t('kb2_files_desc').replace(/\n/g, ' '), url: 'files.html', text: '' },
      { kind: 'page', title: t('nav_news'), desc: t('dash_news'), url: 'news.html', text: '' },
      { kind: 'page', title: t('nav_hall'), desc: t('nav_hall_desc'), url: 'hall.html', text: '' },
    ];

    const terms = db.terms || readCache('ln_terms_cache_v1') || (window.DATA && window.DATA.terms) || [];
    for (const term of terms) {
      const alt = getLangVal(term.alt, l);
      const title = alt && alt.toLowerCase() !== term.term.toLowerCase() ? `${term.term} (${alt})` : term.term;
      out.push({
        kind: 'term',
        title,
        desc: getLangVal(term.definition, l),
        text: (getLangVal(term.body, l) || []).join(' ') + ' ' + (term.items || []).map(it => `${it.label} ${getLangVal(it.text, l)}`).join(' '),
        url: `terms.html#${encodeURIComponent(term.slug)}`,
        ts: term.created_at ? Date.parse(term.created_at) : 0,
      });
    }

    const guides = db.guides || readCache('ln_guides_cache_v1') || (window.DATA && window.DATA.guides) || [];
    for (const g of guides) {
      const lvl = g.level ? `${g.level} · ` : '';
      out.push({
        kind: 'guide',
        title: getLangVal(g.title, l),
        desc: lvl + (getLangVal(g.description, l) || ''),
        text: '',
        url: 'guides.html',
        ts: g.created_at ? Date.parse(g.created_at) : 0,
      });
    }

    const files = db.files || readCache('ln_files_cache_v1') || (window.DATA && window.DATA.files) || [];
    for (const f of files) {
      const catKey = 'fl_' + (f.category === 'autosplitter' ? 'autosplitters' : (f.category || 'other'));
      out.push({
        kind: 'file',
        title: getLangVal(f.title, l),
        desc: `${t(catKey)} · ${getLangVal(f.description, l) || ''}`,
        text: f.file_name || f.format || '',
        url: f.local || String(f.id).startsWith('demo') ? 'files.html' : `files.html#file-${encodeURIComponent(f.id)}`,
        ts: f.created_at ? Date.parse(f.created_at) : 0,
      });
    }

    const news = db.news || readCache('ln_news_cache_v1') || (window.NEWS_DATA || []);
    for (const n of news) {
      const title = typeof n.title === 'object' ? getLangVal(n.title, l) : n.title;
      const desc = n.excerpt ? getLangVal(n.excerpt, l) : (typeof n.desc === 'object' ? getLangVal(n.desc, l) : n.desc);
      const catKey = 'nw_' + (n.category || 'events');
      out.push({
        kind: 'news',
        title,
        desc: `${t(catKey)} · ${desc || ''}`,
        text: getLangVal(n.body, l) || '',
        url: n.local || String(n.id).startsWith('local') ? 'news.html' : `news.html?id=${encodeURIComponent(n.id)}`,
        ts: n.published_at ? Date.parse(n.published_at) : 0,
      });
    }

    const hof = db.hof || readCache('ln_hof_cache_v1') || [];
    for (const h of hof) {
      out.push({
        kind: 'hof',
        title: h.nickname,
        desc: `${h.year}${h.real_name ? ' · ' + h.real_name : ''}`,
        text: '',
        url: 'hall.html',
        ts: h.created_at ? Date.parse(h.created_at) : 0,
      });
    }

    const profiles = db.profiles || readCache('ln_search_profiles_v1') || [];
    for (const p of profiles) {
      out.push({
        kind: 'profile',
        title: p.display_name || p.username,
        desc: `@${p.username}${p.src_name ? ' · speedrun.com: ' + p.src_name : ''}`,
        text: '',
        url: `profile.html?u=${encodeURIComponent(p.username)}`,
        ts: 0,
      });
    }

    const world = window.WORLD_DATA || [];
    const consoles = window.CONSOLE_DATA || [];
    const linked = new Set();
    profiles.forEach(p => {
      if (p.src_name) linked.add(norm(p.src_name));
      if (p.src_id) linked.add('id:' + p.src_id);
    });
    const seenPlayers = new Set();
    const pushPlayer = (p, boardLabel) => {
      const k = (p.sid ? 'id:' + p.sid : norm(p.name)) + '|' + boardLabel;
      if (seenPlayers.has(k) || linked.has(norm(p.name)) || (p.sid && linked.has('id:' + p.sid))) return;
      seenPlayers.add(k);
      const place = 1 + world.filter(r => r.points > p.points).length;
      out.push({
        kind: 'player',
        title: p.name,
        desc: `${boardLabel} · ${tr('pts')}: ${p.points}${boardLabel === 'World' ? ' · #' + place : ''}`,
        text: '',
        url: 'https://www.speedrun.com/user/' + encodeURIComponent(p.name),
        ts: 0,
        pts: p.points || 0,
      });
    };
    world.forEach(p => pushPlayer(p, 'World'));
    consoles.forEach(p => pushPlayer(p, 'Console'));

    return out.map((e) => ({
      ...e,
      _title: norm(e.title),
      _hay: norm([e.title, e.desc, e.text].filter(Boolean).join(' ')),
    }));
  }

  function runSearch(q) {
    const tokens = norm(q).split(/\s+/).filter(Boolean).map(stem);
    if (!tokens.length) return [];
    const hits = [];
    for (const item of items) {
      if (!tokens.every(token => item._hay.includes(token))) continue;
      let score = 0;
      for (const token of tokens) {
        if (item._title === token) score += 10;
        else if (item._title.startsWith(token)) score += 4;
        else if (item._title.includes(token)) score += 2;
      }
      hits.push({ item, score });
    }
    hits.sort((a, b) => {
      if (sortMode === 'name') return a.item.title.localeCompare(b.item.title, lang());
      if (sortMode === 'date') {
        if (!!a.item.ts !== !!b.item.ts) return a.item.ts ? -1 : 1;
        if (a.item.ts !== b.item.ts) return b.item.ts - a.item.ts;
        return (b.item.pts || 0) - (a.item.pts || 0) || b.score - a.score;
      }
      return b.score - a.score || (b.item.ts || 0) - (a.item.ts || 0);
    });
    return hits.slice(0, 12).map(h => h.item);
  }

  function fmtTs(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${String(d.getFullYear()).slice(2)}`;
  }

  function render() {
    const q = input.value.trim();
    if (!q) { close(); return; }
    const results = runSearch(q);
    list.replaceChildren();
    active = -1;

    const bar = document.createElement('li');
    bar.className = 'sr-sort-bar';
    bar.innerHTML = ['relevance', 'date', 'name'].map(m => `<button type="button" class="sr-sort${sortMode === m ? ' active' : ''}" data-sort="${m}">${esc(tr(m))}</button>`).join('');
    bar.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('mousedown', (e) => e.preventDefault()));
    bar.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      sortMode = b.dataset.sort;
      render();
      input.focus();
    }));
    list.append(bar);

    if (!results.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = tr('empty');
      list.append(li);
    } else {
      for (const r of results) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = r.url;
        if (/^https:\/\//i.test(r.url)) { a.target = '_blank'; a.rel = 'noopener'; }
        const top = document.createElement('div');
        top.className = 'sr-top';
        const badge = document.createElement('span');
        badge.className = 'sr-badge kind-' + r.kind;
        badge.textContent = tr(r.kind);
        const title = document.createElement('strong');
        title.textContent = r.title;
        top.append(badge, title);
        if (r.ts) {
          const dt = document.createElement('time');
          dt.textContent = fmtTs(r.ts);
          top.append(dt);
        }
        a.append(top);
        if (r.desc) {
          const d = document.createElement('span');
          d.className = 'sr-desc';
          d.textContent = r.desc;
          a.append(d);
        }
        li.append(a);
        list.append(li);
      }
    }
    list.hidden = false;
  }

  function close() { list.hidden = true; list.replaceChildren(); active = -1; }

  async function refreshRemote() {
    if (loadedRemote || !window.LNAuth) return;
    loadedRemote = true;
    try {
      const sb = await window.LNAuth.ready;
      const pub = (window.LNAuth.publicSb && window.LNAuth.publicSb()) || sb;
      if (!pub) return;
      const cacheSet = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
      await Promise.allSettled([
        loadBoardScript('world_data.js', 'WORLD_DATA'),
        loadBoardScript('console_data.js', 'CONSOLE_DATA'),
        pub.from('kb_files').select('id,title,description,category,file_name,created_at').order('created_at', { ascending: false }).limit(500).then(r => { if (!r.error) { db.files = r.data; cacheSet('ln_files_cache_v1', r.data); } }),
        pub.from('news').select('id,title,excerpt,body,category,published_at').order('published_at', { ascending: false }).limit(200).then(r => { if (!r.error) { db.news = r.data; cacheSet('ln_news_cache_v1', r.data); } }),
        pub.from('terms').select('slug,term,alt,definition,body,items,created_at').order('sort_order', { ascending: true }).limit(500).then(r => { if (!r.error && r.data.length) { db.terms = r.data; cacheSet('ln_terms_cache_v1', r.data); } }),
        pub.from('guides').select('id,title,description,category,level,created_at').order('created_at', { ascending: false }).limit(300).then(r => { if (!r.error) { db.guides = r.data; cacheSet('ln_guides_cache_v1', r.data); } }),
        pub.from('hof_entries').select('id,nickname,real_name,year,created_at').limit(300).then(r => { if (!r.error) { db.hof = r.data; cacheSet('ln_hof_cache_v1', r.data); } }),
        pub.from('profiles').select('username,display_name,src_name,src_id').limit(1000).then(r => { if (!r.error) { db.profiles = r.data; cacheSet('ln_search_profiles_v1', r.data); } }),
      ]);
      items = buildItems();
      if (document.activeElement === input && input.value.trim()) render();
    } catch (e) {}
  }

  input.addEventListener('focus', () => { refreshRemote(); if (input.value.trim()) render(); });
  input.addEventListener('input', () => {
    items = buildItems();
    render();
  });
  input.addEventListener('keydown', (e) => {
    const links = [...list.querySelectorAll('li:not(.sr-sort-bar) a')];
    if (e.key === 'Escape') { close(); input.blur(); return; }
    if (e.key === 'ArrowDown' && links.length) {
      e.preventDefault();
      active = (active + 1) % links.length;
      links.forEach((a, i) => a.classList.toggle('active', i === active));
      links[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp' && links.length) {
      e.preventDefault();
      active = (active - 1 + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle('active', i === active));
      links[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      const target = links[Math.max(0, active)];
      if (target) { e.preventDefault(); window.location.href = target.href; }
    }
  });
  document.addEventListener('click', (e) => { if (!root.contains(e.target)) close(); });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(() => { items = buildItems(); if (!list.hidden) render(); }, 80); });

  items = buildItems();
})();
