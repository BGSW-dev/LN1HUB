




(function () {
  const root = document.getElementById('hof-root');
  if (!root) return;

  if (typeof TRANSLATIONS !== 'undefined') {
    Object.assign(TRANSLATIONS.ru, {
      hof_title: 'Зал славы', hof_sub: 'Легенды, оставившие след в истории спидранов Little Nightmares.',
      hof_ach: 'Достижения', hof_empty: 'Пока пусто', hof_open: 'Подробнее', hof_gallery: 'Галерея', hof_records: 'Лучшие текущие рекорды', hof_close: 'Закрыть', hof_video: 'Видео',
    });
    Object.assign(TRANSLATIONS.en, {
      hof_title: 'Hall of Fame', hof_sub: 'Legends who left their mark on Little Nightmares speedrunning.',
      hof_ach: 'Achievements', hof_empty: 'Nothing here yet', hof_open: 'Details', hof_gallery: 'Gallery', hof_records: 'Best current records', hof_close: 'Close', hof_video: 'Video',
    });
  }
  const tr = (k) => (typeof t === 'function' ? t(k) : k);
  const lang = () => { try { return localStorage.getItem('siteLang') || 'ru'; } catch (e) { return 'ru'; } };
  const pick = (v) => (v && typeof v === 'object' ? v[lang()] || v.ru || v.en || '' : v || '');
  const hall = (window.DATA && window.DATA.hall) || {};
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const isImg = (s) => typeof s === 'string' && (/^https?:\/\//i.test(s) || /\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i.test(s));

  
  const pool = [].concat(window.WORLD_DATA || [], window.RU_DATA || [], window.CONSOLE_DATA || []);
  const fromBoards = (name) => { const n = String(name).toLowerCase(); const f = pool.find((p) => String(p.name).toLowerCase() === n && p.avatar); return f ? f.avatar : ''; };

  function avatarBg(p) {
    const url = isImg(p.avatar) ? p.avatar : fromBoards(p.name);
    const bg = el('div', 'hof-bg');
    if (url) bg.style.backgroundImage = 'url("' + String(url).replace(/"/g, '%22') + '")';
    else { bg.classList.add('plain'); bg.append(el('span', 'hof-initial', String(p.name || '?').trim().charAt(0).toUpperCase())); }
    return bg;
  }

  
  function card(p, i, onClick) {
    const c = el('article', 'hof-card'); c.tabIndex = 0; c.setAttribute('role', 'button'); c.style.setProperty('--i', Math.min(i || 0, 11));
    c.append(avatarBg(p), el('div', 'hof-shade'));
    const body = el('div', 'hof-body');
    body.append(el('h3', 'hof-name', p.name));
    if (p.years) body.append(el('span', 'hof-years', p.years));
    const bio = pick(p.bio);
    if (bio) body.append(el('p', 'hof-teaser', bio.split('\n')[0]));
    const more = el('span', 'hof-more'); more.append(el('span', null, tr('hof_open')), el('i', null, '→')); body.append(more);
    c.append(body);
    c.addEventListener('click', () => onClick(c));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(c); } });
    return c;
  }

  
  let stage = null;

  function section(title, d) {
    const s = el('section', 'hof-d-sec'); s.style.setProperty('--d', d);
    if (title) s.append(el('h4', 'hof-d-title', title));
    return s;
  }

  function detail(p) {
    const box = el('div', 'hof-detail'); let d = 0;
    const bio = pick(p.bio); const ach = (p.achievements || []).map(pick).filter(Boolean);
    const links = Object.entries(p.links || {}).filter(([, v]) => /^https?:\/\//i.test(v));
    const text = pick(p.story) || bio;
    if (text || ach.length || links.length) {
      const s = section('', d++); s.classList.add('hof-d-text');
      if (text) text.split('\n').filter(Boolean).forEach((para) => s.append(el('p', 'hof-d-p', para)));
      if (ach.length) { s.append(el('h4', 'hof-d-title', tr('hof_ach'))); const ul = el('ul', 'hof-ach'); ach.forEach((a) => ul.append(el('li', null, a))); s.append(ul); }
      if (links.length) { const l = el('div', 'hof-links'); links.forEach(([k, v]) => { const a = el('a', null, k); a.href = v; a.target = '_blank'; a.rel = 'noopener'; l.append(a); }); s.append(l); }
      box.append(s);
    }
    const imgs = (p.images || []).map((x) => (typeof x === 'string' ? { src: x } : x)).filter((x) => isImg(x.src));
    if (imgs.length) {
      const s = section(tr('hof_gallery'), d++); const g = el('div', 'hof-gallery');
      imgs.forEach((im, k) => {
        const f = el('figure', 'hof-fig'); f.style.setProperty('--k', Math.min(k, 8));
        const img = document.createElement('img'); img.src = im.src; img.alt = ''; img.loading = 'lazy';
        f.append(img); const cap = pick(im.caption); if (cap) f.append(el('figcaption', null, cap));
        f.addEventListener('click', () => lightbox(im.src, cap)); g.append(f);
      });
      s.append(g); box.append(s);
    }
    const recs = p.records || [];
    if (recs.length) {
      const s = section(tr('hof_records'), d++); s.classList.add('hof-d-rec'); const list = el('div', 'hof-rec');
      recs.forEach((r, k) => {
        const row = el('div', 'hof-rec-row'); row.style.setProperty('--k', Math.min(k, 8));
        row.append(el('span', 'hof-rec-cat', pick(r.cat)), el('span', 'hof-rec-time', r.time || ''));
        row.append(el('span', 'hof-rec-place', r.place ? '#' + r.place : ''));
        if (isImg(r.link) || /^https?:\/\//i.test(r.link || '')) { const a = el('a', 'hof-rec-link', tr('hof_video')); a.href = r.link; a.target = '_blank'; a.rel = 'noopener'; row.append(a); } else row.append(el('span'));
        list.append(row);
      });
      s.append(list); box.append(s);
    }
    return box;
  }

  function lightbox(src, cap) {
    const lb = el('div', 'hof-lb'); const img = document.createElement('img'); img.src = src; lb.append(img);
    if (cap) lb.append(el('span', null, cap));
    lb.addEventListener('click', (e) => { e.stopPropagation(); lb.classList.remove('show'); setTimeout(() => lb.remove(), 250); });
    document.body.append(lb); requestAnimationFrame(() => lb.classList.add('show'));
  }

  function openPlayer(p, srcCard) {
    if (stage) return;
    const from = srcCard.getBoundingClientRect();
    stage = el('div', 'hof-stage'); stage.setAttribute('role', 'dialog');
    const inner = el('div', 'hof-stage-in');
    const hero = card(p, 0, () => closePlayer()); hero.classList.add('focus'); hero.style.animation = 'none';
    hero.style.width = from.width + 'px'; hero.style.maxWidth = '100%';
    const x = el('button', 'hof-x', '×'); x.type = 'button'; x.setAttribute('aria-label', tr('hof_close')); x.addEventListener('click', () => closePlayer());
    const det = detail(p);
    inner.append(hero, det); stage.append(inner, x);
    stage.addEventListener('click', (e) => { if (e.target === stage || e.target === inner) closePlayer(); });
    document.body.append(stage); document.body.style.overflow = 'hidden';
    stage._ctx = { srcCard, hero, det };
    srcCard.classList.add('ghost');
    
    const to = hero.getBoundingClientRect();
    hero.style.transition = 'none';
    hero.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px)`;
    void hero.offsetWidth;
    stage.classList.add('show');
    hero.style.transition = ''; hero.style.transform = '';
    setTimeout(() => stage && stage.classList.add('detail-in'), 380);
  }

  function closePlayer(instant) {
    const st = stage; if (!st) return; stage = null;
    const { srcCard, hero } = st._ctx;
    const done = () => { st.remove(); srcCard.classList.remove('ghost'); document.body.style.overflow = ''; };
    if (instant) return done();
    st.classList.remove('detail-in'); st.classList.add('closing');
    setTimeout(() => {
      const a = hero.getBoundingClientRect(), b = srcCard.getBoundingClientRect();
      hero.style.transform = `translate(${b.left - a.left}px, ${b.top - a.top}px)`;
      st.classList.remove('show');
      setTimeout(done, 520);
    }, 220);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const lb = document.querySelector('.hof-lb'); lb ? lb.click() : closePlayer(); } });

  function render() {
    const grid = document.getElementById('hof-grid');
    closePlayer(true);
    grid.replaceChildren();
    const list = hall.players || [];
    if (!list.length) grid.append(el('p', 'hof-empty', tr('hof_empty')));
    list.forEach((p, i) => grid.append(card(p, i, (c) => openPlayer(p, c))));

    const ev = document.getElementById('hof-events');
    const events = hall.events || [];
    ev.replaceChildren();
    if (!events.length) ev.append(el('p', 'hof-empty', tr('hof_empty')));
    events.forEach((e) => {
      const a = el('article', 'event'); a.append(el('span', 'event-date', e.date || ''));
      const b = el('div', 'event-card'); b.append(el('h3', null, pick(e.title)), el('p', null, pick(e.text))); a.append(b); ev.append(a);
    });
  }

  const hist = document.getElementById('hof-hist'); const btn = document.getElementById('hof-hist-btn');
  btn.addEventListener('click', () => { const on = !hist.classList.contains('open'); hist.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); });
  setTimeout(() => root.classList.add('hof-ready'), 1600);

  const prev = window.refreshAllContent;
  window.refreshAllContent = function (l) { if (prev) prev(l); render(); };
  render();
})();