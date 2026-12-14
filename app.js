(function () {
  const NEWS_DATA = window.NEWS_DATA || [];
  const { esc, getLangVal } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const fmt = (n) => Number.isInteger(n) ? String(n) : Number(n).toFixed(1);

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
    if (!container) return;
    let latest = null;
    try {
      const cached = JSON.parse(sessionStorage.getItem('ln_news_cache_v1'));
      if (Array.isArray(cached) && cached.length) latest = cached[0];
    } catch (e) {}
    if (!latest && NEWS_DATA.length) latest = NEWS_DATA[0];
    if (!latest) return;
    const l = lang();
    const title = typeof latest.title === 'object' ? getLangVal(latest.title, l) : latest.title;
    const desc = latest.excerpt ? getLangVal(latest.excerpt, l) : (typeof latest.desc === 'object' ? getLangVal(latest.desc, l) : latest.desc);
    const date = latest.published_at ? latest.published_at.split('-').reverse().join('.') : latest.date;
    container.innerHTML = `
      <div class="news-img"${latest.image_url ? ` style="background-image:url('${esc(latest.image_url)}');background-size:cover;"` : ''}></div>
      <div class="news-text">
        <h4>${esc(title)}</h4>
        <p>${esc(desc || '')}</p>
        <span class="news-date">${esc(date || '')}</span>
      </div>`;
    container.onclick = () => { location.href = latest.local || !latest.id ? 'news.html' : 'news.html?id=' + encodeURIComponent(latest.id); };
  }

  window.refreshAllContent = function () {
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
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      applyLanguage(lang());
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
