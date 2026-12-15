/* LN1 Hub — временная тестовая страница: живые данные + переключение языка */
(function () {
  'use strict';

  const T = {
    ru: {
      nav_home: 'Главная', nav_lb: 'Лидеры', nav_guides: 'Гайды', nav_files: 'Файлы', nav_news: 'Новости',
      login: 'Войти', badge: 'Little Nightmares',
      hero_sub: 'Сообщество спидраннеров Little Nightmares 1.<br>Гайды, лидерборд, файлы и многое другое.',
      btn_lb: 'Перейти к лидерам', btn_more: 'Узнать больше',
      stat_points: 'Всего очков', stat_players: 'Участников',
      stat_best: 'Лучший забег (Any%)', stat_runs: 'Забегов в базе',
      news_title: 'Последние новости', news_all: 'Все новости',
      features_title: 'Возможности',
      f1a: 'Лидерборд', f1b: 'и статистика',
      f2a: 'Гайды', f2b: 'и советы',
      f3a: 'Файлы', f3b: 'и ресурсы',
      f4a: 'Сообщество', f4b: 'и поддержка',
      ftr_copy: '© 2026 LN1 Hub. Все права защищены.',
      demo_title: 'Новый дизайн сайта!',
      demo_desc: 'Мы полностью обновили интерфейс LN1 Hub. Теперь ещё удобнее и красивее.',
      demo_date: '14.12.2026'
    },
    en: {
      nav_home: 'Home', nav_lb: 'Leaders', nav_guides: 'Guides', nav_files: 'Files', nav_news: 'News',
      login: 'Log in', badge: 'Little Nightmares',
      hero_sub: 'The Little Nightmares 1 speedrunning community.<br>Guides, leaderboard, files and more.',
      btn_lb: 'Go to leaderboard', btn_more: 'Learn more',
      stat_points: 'Total points', stat_players: 'Players',
      stat_best: 'Best run (Any%)', stat_runs: 'Runs tracked',
      news_title: 'Latest news', news_all: 'All news',
      features_title: 'Features',
      f1a: 'Leaderboard', f1b: 'and stats',
      f2a: 'Guides', f2b: 'and tips',
      f3a: 'Files', f3b: 'and resources',
      f4a: 'Community', f4b: 'and support',
      ftr_copy: '© 2026 LN1 Hub. All rights reserved.',
      demo_title: 'New site design!',
      demo_desc: 'We have fully redesigned the LN1 Hub interface. Now even more convenient and beautiful.',
      demo_date: '12/14/2026'
    }
  };

  const $ = (id) => document.getElementById(id);

  let lang = 'ru';
  try { lang = localStorage.getItem('siteLang') === 'en' ? 'en' : 'ru'; } catch (e) {}

  const txt = (key) => (T[lang] && T[lang][key]) || T.ru[key] || key;
  const locale = () => (lang === 'en' ? 'en-US' : 'ru-RU');
  const fmtInt = (n) => Number(n).toLocaleString(locale());

  /* --- статистика из world_data.js --- */
  const rows = Array.isArray(window.WORLD_DATA) ? window.WORLD_DATA : [];
  const stats = (function () {
    let points = 0, runs = 0, best = Infinity;
    for (const p of rows) {
      points += Number(p && p.points) || 0;
      const det = (p && p.det) || {};
      for (const cat of Object.keys(det)) {
        const list = det[cat];
        if (!Array.isArray(list)) continue;
        runs += list.length;
        if (cat !== 'any') continue;
        for (const d of list) {
          const t = Number(d && d.t);
          if (t > 0 && t < best) best = t;
        }
      }
    }
    return { points: points, players: rows.length, runs: runs, best: Number.isFinite(best) ? best : null };
  })();

  function fmtTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0');
  }

  /* --- последняя новость: кэш страницы новостей или NEWS_DATA --- */
  const news = (function () {
    try {
      const c = JSON.parse(sessionStorage.getItem('ln_news_cache_v1'));
      if (Array.isArray(c) && c.length) return c[0];
    } catch (e) {}
    const list = Array.isArray(window.NEWS_DATA) ? window.NEWS_DATA : [];
    return list.find((n) => n && (n.desc || n.excerpt)) || null;
  })();

  const val = (v) => {
    if (Array.isArray(v)) return v.join(' ');
    if (v && typeof v === 'object') return v[lang] || v.ru || v.en || '';
    return v || '';
  };

  function newsDate(item) {
    const iso = item.published_at ? String(item.published_at).slice(0, 10) : '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      const p = iso.split('-');
      return lang === 'en' ? p[1] + '/' + p[2] + '/' + p[0] : p[2] + '.' + p[1] + '.' + p[0];
    }
    return item.date || '';
  }

  function renderStats() {
    $('stat-points').textContent = stats.points ? fmtInt(Math.round(stats.points)) : '—';
    $('stat-players').textContent = stats.players ? fmtInt(stats.players) : '—';
    $('stat-best').textContent = stats.best ? fmtTime(stats.best) : '—';
    $('stat-runs').textContent = stats.runs ? fmtInt(stats.runs) : '—';
  }

  function renderNews() {
    const card = $('news-card');
    const img = $('news-img');
    if (!news) {
      $('news-title').textContent = txt('demo_title');
      $('news-desc').textContent = txt('demo_desc');
      $('news-date').textContent = txt('demo_date');
      img.src = 'img/news/beglec.jpg';
      card.href = 'news.html';
      return;
    }
    $('news-title').textContent = val(news.title) || txt('demo_title');
    $('news-desc').textContent = val(news.excerpt) || val(news.desc) || val(news.body) || txt('demo_desc');
    $('news-date').textContent = newsDate(news) || txt('demo_date');
    img.src = typeof news.image_url === 'string' && /^https?:\/\//i.test(news.image_url)
      ? news.image_url
      : 'img/news/beglec.jpg';
    const local = news.local || news.id == null || typeof news.id === 'number' || String(news.id).indexOf('local') === 0;
    card.href = local ? 'news.html' : 'news.html?id=' + encodeURIComponent(news.id);
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = txt(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = txt(el.dataset.i18nHtml); });
    $('lang-label').textContent = lang.toUpperCase();
    document.querySelectorAll('#lang-menu [data-lang]').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    renderStats();
    renderNews();
  }

  /* --- переключатель языка --- */
  const langBox = $('lang');
  const langBtn = $('lang-btn');
  const closeLang = () => {
    langBox.classList.remove('open');
    langBtn.setAttribute('aria-expanded', 'false');
  };

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langBox.classList.toggle('open');
    langBtn.setAttribute('aria-expanded', String(langBox.classList.contains('open')));
  });

  $('lang-menu').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn) return;
    lang = btn.dataset.lang === 'en' ? 'en' : 'ru';
    closeLang();
    applyLang();
  });

  document.addEventListener('click', (e) => { if (!langBox.contains(e.target)) closeLang(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLang(); });

  applyLang();
})();
