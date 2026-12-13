(function () {
  const D = window.DATA || {};
  const terms = D.terms || [];
  const guides = D.guides || [];
  const files = D.files || [];
  const hall = D.hall || { players: [], events: [] };
  const NEWS_DATA = window.NEWS_DATA || [];
  const TAG_NAMES_EN = { 'Обновления': 'Updates', 'Турниры': 'Tournaments', 'Гайды': 'Guides', 'Сообщество': 'Community' };
  const { esc, getLangVal } = window.LNShared;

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
      const alt = getLangVal(item.alt, l);
      out.push({
        title: alt && alt.toLowerCase() !== item.term.toLowerCase() ? `${item.term} (${alt})` : item.term,
        description: getLangVal(item.definition, l),
        url: `terms.html#${encodeURIComponent(item.slug)}`,
        text: (getLangVal(item.body, l) || []).join(' ') + ' ' + (item.items || []).map(i => `${i.label} ${getLangVal(i.text, l)}`).join(' '),
      });
    }
    for (const g of guides) {
      out.push({ title: getLangVal(g.title, l), description: getLangVal(g.description, l), url: 'kb.html', text: '' });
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
