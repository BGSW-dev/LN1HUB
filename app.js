(function () {
  const D = window.DATA || {};
  const terms = D.terms || [];
  const guides = D.guides || [];
  const files = D.files || [];
  const hall = D.hall || { players: [], events: [] };
  const NEWS_DATA = window.NEWS_DATA || [];
  const TAG_NAMES_EN = { 'Обновления': 'Updates', 'Турниры': 'Tournaments', 'Гайды': 'Guides', 'Сообщество': 'Community' };
  const { esc, getLangVal, videoEmbed } = window.LNShared;

  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const tagLabel = (tag) => lang() === 'en' ? (TAG_NAMES_EN[tag] || tag) : tag;
  const newsText = (v) => getLangVal(v, lang());
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е');
  const stem = (s) => s.length >= 5 ? s.slice(0, Math.max(4, s.length - 2)) : s;
  const fmt = (n) => Number.isInteger(n) ? String(n) : Number(n).toFixed(1);

  function buildIndex() {
    const l = lang();
    const out = [
      { title: t('nav_lb'), description: t('nav_lb_desc'), url: 'leaderboard.html', text: '' },
      { title: t('nav_kb'), description: t('nav_kb_desc'), url: 'kb.html', text: '' },
      { title: t('nav_hall'), description: t('nav_hall_desc'), url: 'hall.html', text: '' },
      { title: t('nav_news'), description: t('dash_news'), url: 'news.html', text: '' },
    ];
    for (const item of terms) {
      out.push({
        title: item.alt ? `${item.term} (${item.alt})` : item.term,
        description: getLangVal(item.definition, l),
        url: `kb.html#${item.slug}`,
        text: (getLangVal(item.body, l) || []).join(' ') + ' ' + (item.items || []).map(i => `${i.label} ${getLangVal(i.text, l)}`).join(' '),
      });
    }
    for (const g of guides) {
      out.push({ title: getLangVal(g.title, l), description: getLangVal(g.description, l), url: `kb.html#guide-${g.slug}`, text: '' });
    }
    for (const p of hall.players) {
      out.push({ title: p.name, description: getLangVal(p.bio, l) || '', url: `hall.html#player-${p.slug}`, text: '' });
    }
    for (const e of hall.events) {
      out.push({ title: getLangVal(e.title, l), description: getLangVal(e.text, l), url: `hall.html#event-${e.slug}`, text: '' });
    }
    return out.map((e) => ({
      ...e,
      _title: norm(e.title),
      _hay: norm([e.title, e.description, e.text].filter(Boolean).join(' ')),
    }));
  }

  let INDEX = buildIndex();

  function search(q, limit = 8) {
    const tokens = norm(q).split(/\s+/).filter(Boolean).map(stem);
    if (!tokens.length) return [];
    const hits = [];
    for (const item of INDEX) {
      if (!tokens.every(token => item._hay.includes(token))) continue;
      let score = 0;
      for (const token of tokens) {
        if (item._title.includes(token)) score += 2;
        if (item._title.startsWith(token)) score += 1;
      }
      hits.push({ item, score });
    }
    hits.sort((a, b) => b.score - a.score);
    return hits.slice(0, limit).map(h => h.item);
  }

  function initSearch() {
    const root = document.querySelector('[data-search]');
    if (!root) return;
    const input = root.querySelector('input');
    const list = root.querySelector('[data-results]');
    let active = -1;

    function close() { list.hidden = true; list.replaceChildren(); active = -1; }

    function render(results) {
      list.replaceChildren();
      active = -1;
      if (!results.length) {
        const li = document.createElement('li');
        li.className = 'empty';
        li.textContent = root.dataset.empty || (lang() === 'en' ? 'Nothing found' : 'Ничего не найдено');
        list.append(li);
      } else {
        for (const r of results) {
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = r.url;
          const title = document.createElement('strong');
          title.textContent = r.title;
          a.append(title);
          if (r.description) {
            const d = document.createElement('span');
            d.textContent = r.description;
            a.append(d);
          }
          li.append(a);
          list.append(li);
        }
      }
      list.hidden = false;
    }

    input.addEventListener('input', () => {
      if (!input.value.trim()) return close();
      render(search(input.value));
    });
    input.addEventListener('keydown', (e) => {
      const links = [...list.querySelectorAll('a')];
      if (e.key === 'Escape') { close(); input.blur(); return; }
      if (e.key === 'ArrowDown' && links.length) {
        e.preventDefault();
        active = (active + 1 + links.length) % links.length;
        links[active].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        const target = links[active] || links[0];
        if (target) { e.preventDefault(); window.location.href = target.href; }
      }
    });
    document.addEventListener('click', (e) => { if (!root.contains(e.target)) close(); });
  }

  function renderTerms() {
    const chips = document.getElementById('terms-chips');
    const track = document.getElementById('terms-track');
    if (!chips || !track) return;
    const l = lang();
    chips.replaceChildren();
    track.replaceChildren();
    const totalEl = document.getElementById('terms-total');
    if (totalEl) totalEl.textContent = terms.length;

    terms.forEach((item, i) => {
      const chip = document.createElement('button');
      chip.className = 'chip';
      chip.dataset.index = i;
      chip.dataset.chip = '';
      chip.textContent = item.term;
      chips.append(chip);

      const slide = document.createElement('div');
      slide.className = 'slide';
      slide.id = item.slug;
      const body = getLangVal(item.body, l) || [];
      const items = item.items || [];
      slide.innerHTML = `
        <article class="term-card">
          <h2 class="term-name">${esc(item.term)}</h2>
          ${item.alt ? `<p class="term-alt">${esc(item.alt)}</p>` : ''}
          <p class="term-def">${esc(getLangVal(item.definition, l))}</p>
          ${body.map(p => `<p class="term-body">${esc(p)}</p>`).join('')}
          ${item.items ? `<ul class="term-items">${items.map(it => `<li><strong>${esc(it.label)}</strong><span>${esc(getLangVal(it.text, l))}</span></li>`).join('')}</ul>` : ''}
        </article>`;
      track.append(slide);
    });
  }

  function initDeck() {
    const root = document.querySelector('[data-deck]');
    if (!root) return;
    if (root._deck) { root._deck.sync(); return; }

    const track = root.querySelector('[data-track]');
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const count = root.querySelector('[data-count]');
    const slides = () => [...track.children];
    const chips = () => [...root.querySelectorAll('[data-chip]')];

    let current = 0, target = null, timer = 0;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const arm = (ms) => { clearTimeout(timer); timer = setTimeout(() => (target = null), ms); };

    function update(i, writeHash) {
      const list = slides();
      if (!list.length) return;
      current = i;
      count.textContent = `${i + 1} / ${list.length}`;
      prev.disabled = i === 0;
      next.disabled = i === list.length - 1;
      chips().forEach((c, k) => {
        c.classList.toggle('active', k === i);
        if (k === i) {
          c.setAttribute('aria-current', 'true');
          const box = c.parentElement;
          box.scrollTo({ left: c.offsetLeft - (box.clientWidth - c.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'instant' });
        } else c.removeAttribute('aria-current');
      });
      if (writeHash) history.replaceState(null, '', '#' + list[i].id);
    }

    function goTo(i, opts = {}) {
      const list = slides();
      if (!list.length) return;
      const idx = Math.max(0, Math.min(list.length - 1, i));
      target = idx;
      arm(300);
      track.scrollTo({ left: list[idx].offsetLeft, behavior: (opts.animate ?? smooth) ? 'smooth' : 'instant' });
      update(idx, opts.writeHash !== false);
    }

    let ticking = false;
    track.addEventListener('scroll', () => {
      if (target !== null) arm(150);
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const list = slides();
        if (!list.length) return;
        const idx = Math.max(0, Math.min(list.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
        if (target !== null) { if (idx === target) target = null; return; }
        if (idx !== current) update(idx, true);
      });
    });

    prev.addEventListener('click', () => goTo(current - 1));
    next.addEventListener('click', () => goTo(current + 1));
    root.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chip]');
      if (chip) goTo(Number(chip.dataset.index));
    });
    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
    });
    window.addEventListener('resize', () => {
      const list = slides();
      if (list[current]) track.scrollTo({ left: list[current].offsetLeft, behavior: 'instant' });
    });

    function fromHash(animate) {
      const id = decodeURIComponent(location.hash.slice(1));
      const idx = slides().findIndex(s => s.id === id);
      if (idx === -1) return false;
      goTo(idx, { animate, writeHash: false });
      return true;
    }
    window.addEventListener('hashchange', () => fromHash(true));

    root._deck = {
      sync() {
        const list = slides();
        if (!list.length) return;
        current = Math.min(current, list.length - 1);
        if (!fromHash(false)) {
          track.scrollTo({ left: list[current].offsetLeft, behavior: 'instant' });
          update(current, false);
        }
      },
    };
    root._deck.sync();
  }

  function initKbNav() {
    const btns = [...document.querySelectorAll('[data-kb-nav]')];
    if (!btns.length) return;
    const set = (id) => btns.forEach(b => b.classList.toggle('active', b.dataset.kbNav === id));
    btns.forEach(b => b.addEventListener('click', () => {
      const el = document.getElementById(b.dataset.kbNav);
      if (!el) return;
      set(b.dataset.kbNav);
      lockUntil = Date.now() + 1200;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    const termsEl = document.getElementById('sec-terms');
    let raf = 0;
    let lockUntil = 0;
    window.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!termsEl || Date.now() < lockUntil) return;
        const inTerms = termsEl.getBoundingClientRect().bottom > 230;
        const active = btns.find(b => b.classList.contains('active'))?.dataset.kbNav;
        if (inTerms) set('sec-terms');
        else if (active === 'sec-terms') set('sec-guides');
      });
    }, { passive: true });
  }

  function revealHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const termsSec = document.getElementById('sec-terms');
    const isTerm = !!termsSec && terms.some(term => term.slug === id);
    const el = isTerm ? termsSec : (/^(guide|file|player|event)-/.test(id) ? document.getElementById(id) : null);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: isTerm ? 'start' : 'center' }), 80);
  }

  function renderGuides() {
    const el = document.getElementById('guides-list');
    if (!el) return;
    const l = lang();
    const play = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    el.innerHTML = guides.map(g => {
      const embed = videoEmbed(g.video);
      return `
        <article class="guide" id="guide-${esc(g.slug)}">
          <div class="guide-media">
            ${embed ? `<iframe src="${embed}" loading="lazy" allowfullscreen></iframe>` : `<div class="video-ph">${play}</div>`}
          </div>
          <h3>${esc(getLangVal(g.title, l))}</h3>
          <p>${esc(getLangVal(g.description, l))}</p>
          ${embed ? '' : `<span class="guide-soon">${t('video_soon')}</span>`}
        </article>`;
    }).join('');
  }

  function renderFiles() {
    const grids = document.querySelectorAll('[data-file-grid]');
    if (!grids.length) return;
    const l = lang();
    grids.forEach(grid => {
      const type = grid.dataset.fileGrid;
      const list = files.filter(f => f.type === type);
      if (!list.length) {
        grid.innerHTML = `<p style="color:var(--muted);text-align:center;padding:20px;">${esc(t('no_data'))}</p>`;
        return;
      }
      grid.innerHTML = list.map(f => `
        <article class="file" id="file-${esc(f.slug)}">
          <div class="file-icon"><span>${esc(f.format || 'FILE')}</span></div>
          <h3>${esc(getLangVal(f.title, l))}</h3>
          <p>${esc(getLangVal(f.description, l))}</p>
          ${f.size ? `<span class="file-meta">${esc(f.size)}</span>` : ''}
          ${f.url && f.url !== '#' ? `<a class="btn" href="${esc(f.url)}" download>${t('download')}</a>` : ''}
        </article>`).join('');
    });
  }

  function initFilesNav() {
    const btns = [...document.querySelectorAll('[data-files-nav]')];
    if (!btns.length) return;
    btns.forEach(b => b.addEventListener('click', () => {
      const el = document.getElementById(b.dataset.filesNav);
      if (!el) return;
      btns.forEach(x => x.classList.toggle('active', x === b));
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  }

  function renderDashboardTop(which) {
    const tbody = document.getElementById('dash-top-body');
    if (!tbody) return;
    const rows = (which === 'world' ? window.WORLD_DATA : window.RU_DATA) || [];
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:20px;">${esc(t('no_data'))}</td></tr>`;
      return;
    }
    tbody.innerHTML = rows.slice(0, 5).map((p, i) => {
      const rankClass = ['gold', 'silver', 'bronze'][i] || '';
      const avatarHtml = p.avatar && p.avatar.trim() !== ''
        ? `<img src="${esc(p.avatar)}" alt="" onerror="this.style.display='none'">`
        : `<svg style="width:24px;height:24px;fill:var(--muted);" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
      const rank = 1 + rows.filter(r => r.points > p.points).length;
      return `
        <tr>
          <td><span class="rank ${rankClass}">${rank}</span></td>
          <td class="player-cell">${avatarHtml}<span>${esc(p.name)}</span></td>
          <td class="points">${fmt(p.points)}</td>
        </tr>`;
    }).join('');
  }

  function renderDashboardLatestNews() {
    const container = document.getElementById('dash-latest-news-content');
    if (!container || !NEWS_DATA.length) return;
    const news = NEWS_DATA[0];
    container.innerHTML = `
      <div class="news-img"></div>
      <div class="news-text">
        <h4>${esc(newsText(news.title))}</h4>
        <p>${esc(newsText(news.desc))}</p>
        <span class="news-date">${esc(news.date)}</span>
      </div>`;
    container.onclick = () => openNewsModal(news);
  }

  function openNewsModal(news) {
    const modal = document.getElementById('news-modal');
    if (!modal) return;
    document.getElementById('news-modal-title').textContent = newsText(news.title);
    document.getElementById('news-modal-tag').textContent = tagLabel(news.tag);
    document.getElementById('news-modal-date').textContent = news.date;
    document.getElementById('news-modal-desc').textContent = newsText(news.desc);
    modal.showModal();
  }

  function renderNewsPage(activeTag = 'all') {
    const container = document.getElementById('news-list-container');
    const categoriesEl = document.getElementById('news-categories-container');
    if (!container || !categoriesEl) return;

    const counts = {};
    NEWS_DATA.forEach(news => { counts[news.tag] = (counts[news.tag] || 0) + 1; });

    categoriesEl.innerHTML = `<li class="${activeTag === 'all' ? 'active' : ''}" data-tag="all"><span>${esc(t('news_all'))}</span> <span class="count">${NEWS_DATA.length}</span></li>`
      + Object.keys(counts).map(tag => `<li class="${activeTag === tag ? 'active' : ''}" data-tag="${esc(tag)}"><span>${esc(tagLabel(tag))}</span> <span class="count">${counts[tag]}</span></li>`).join('');

    const filtered = activeTag === 'all' ? NEWS_DATA : NEWS_DATA.filter(n => n.tag === activeTag);
    container.innerHTML = filtered.length ? filtered.map(n => `
      <article class="news-card" data-id="${n.id}">
        <div class="news-img-large"></div>
        <div class="news-content-box">
          <div class="news-meta">
            <span class="news-tag">${esc(tagLabel(n.tag))}</span>
            <span class="news-date">${esc(n.date)}</span>
          </div>
          <h2>${esc(newsText(n.title))}</h2>
          <p>${esc(newsText(n.desc))}</p>
        </div>
        <div class="news-arrow">&rsaquo;</div>
      </article>`).join('')
      : `<p style="color:var(--muted); text-align:center; padding: 20px;">${esc(t('news_empty'))}</p>`;

    container.querySelectorAll('.news-card').forEach(card => {
      card.addEventListener('click', () => {
        const news = NEWS_DATA.find(x => x.id === parseInt(card.dataset.id, 10));
        if (news) openNewsModal(news);
      });
    });
    categoriesEl.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => renderNewsPage(li.dataset.tag));
    });
  }

  window.refreshAllContent = function () {
    INDEX = buildIndex();
    if (document.getElementById('terms-track')) { renderTerms(); initDeck(); }
    if (document.getElementById('guides-list')) renderGuides();
    if (document.querySelector('[data-file-grid]')) renderFiles();
    if (document.getElementById('dash-top-body')) {
      let btn = document.querySelector('.dash-tabs .active');
      if (lang() === 'en' && btn && btn.dataset.lb === 'ru') {
        btn.classList.remove('active');
        btn = document.getElementById('dash-tab-world');
        if (btn) btn.classList.add('active');
      }
      renderDashboardTop(btn ? btn.dataset.lb : 'world');
    }
    if (document.getElementById('dash-latest-news-content')) renderDashboardLatestNews();
    if (document.getElementById('news-list-container')) {
      const activeLi = document.querySelector('#news-categories-container li.active');
      renderNewsPage(activeLi ? activeLi.dataset.tag : 'all');
    }
  };

  function initModals() {
    const infoContent = document.querySelector('#info-modal .modal-content');
    if (infoContent) {
      const form = infoContent.querySelector('form');
      if (form && !infoContent.querySelector('[data-i18n="modal_p4"]')) {
        const p = document.createElement('p');
        p.setAttribute('data-i18n', 'modal_p4');
        infoContent.insertBefore(p, form);
      }
    }

    const langSwitcher = document.getElementById('lang-switcher');
    const langBtn = langSwitcher?.querySelector('.lang-btn');
    if (langBtn && langSwitcher) {
      langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langSwitcher.classList.toggle('open');
      });
      document.addEventListener('click', (e) => {
        if (!langSwitcher.contains(e.target)) langSwitcher.classList.remove('open');
      });
      langSwitcher.querySelectorAll('.lang-option').forEach(opt => {
        opt.addEventListener('click', () => {
          applyLanguage(opt.dataset.lang);
          langSwitcher.classList.remove('open');
        });
      });
    }

    const infoBtn = document.getElementById('info-btn');
    const infoModal = document.getElementById('info-modal');
    if (infoBtn && infoModal) {
      infoBtn.addEventListener('click', () => infoModal.showModal());
      infoModal.addEventListener('click', (e) => { if (e.target === infoModal) infoModal.close(); });
    }
    const newsModal = document.getElementById('news-modal');
    if (newsModal) {
      newsModal.addEventListener('click', (e) => { if (e.target === newsModal) newsModal.close(); });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      applyLanguage(lang());
      initSearch();
      if (document.getElementById('terms-track')) { renderTerms(); initDeck(); }
      if (document.getElementById('guides-list')) renderGuides();
      if (document.querySelector('[data-file-grid]')) renderFiles();
      initFilesNav();
      if (document.getElementById('dash-top-body')) {
        renderDashboardTop('world');
        const btnRu = document.getElementById('dash-tab-ru');
        const btnWorld = document.getElementById('dash-tab-world');
        if (btnRu && btnWorld) {
          btnRu.addEventListener('click', () => {
            btnRu.classList.add('active');
            btnWorld.classList.remove('active');
            renderDashboardTop('ru');
          });
          btnWorld.addEventListener('click', () => {
            btnWorld.classList.add('active');
            btnRu.classList.remove('active');
            renderDashboardTop('world');
          });
        }
      }
      if (document.getElementById('dash-latest-news-content')) renderDashboardLatestNews();
      if (document.getElementById('news-list-container')) renderNewsPage('all');
      initKbNav();
      revealHash();
      window.addEventListener('hashchange', revealHash);
      initModals();
    } catch (err) {
      console.error('Ошибка при инициализации сайта:', err);
    }
  });
})();

(function () {
  const mark = () => setTimeout(() => document.documentElement.classList.add('ready'), 1800);
  if (document.readyState === 'complete') mark();
  else window.addEventListener('load', mark);
})();
