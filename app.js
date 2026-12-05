const NEWS_DATA = [
  { id: 1, title: 'Preview #3!', date: '28.10.2024', tag: 'Обновления', desc: '' },
];

const TAG_NAMES_EN = { 'Обновления': 'Updates', 'Турниры': 'Tournaments', 'Гайды': 'Guides', 'Сообщество': 'Community' };

const TRANSLATIONS = {
  ru: {
    nav_home: "Главная", nav_news: "Новости",
    nav_lb: "Лидерборд", nav_kb: "База Знаний", nav_hall: "Зал славы", nav_extra: "Дополнительно",
    nav_lb_desc: "Места и очки игроков", nav_kb_desc: "Термины, гайды, файлы", nav_hall_desc: "Игроки и история", nav_extra_desc: "Новости и анонсы",
    search_ph: "Поиск по сайту", back: "На главную",
    footer_tg: "ТГК", footer_discord: "Дискорд",

    home_card_lb: "Лучшие результаты сообщества",
    home_card_kb: "Термины, гайды и полезные файлы",
    home_card_hall: "Великие игроки и исторические события",
    home_card_news: "Последние обновления и анонсы",

    dash_top: "Топ игроков",
    dash_top_link: "Перейти к лидерборду →",
    dash_news: "Последние новости",
    dash_news_link: "Все новости →",
    news_title: "Новый рекорд в Little Nightmares!",
    news_desc: "Ghhhosto устанавливает новый рекорд в категории Any% — 32:35!",

    discord_title: "Присоединяйся к нашему Discord!",
    discord_desc: "Общайся, следи за новостями и участвуй в жизни сообщества.",
    discord_btn: "Перейти →",

    news_title_page: "НОВОСТИ",
    news_subtitle: "Последние новости и обновления сообщества",
    news_categories: "Категории",
    news_all: "Все", news_empty: "Нет новостей в этой категории.", no_data: "Нет данных",

    kb_title: "База Знаний", kb_sub: "Здесь собрана вся нужная информация, чтобы начать спидранить. Гайды, объяснения — всё тут.",
    tab_terms: "Термины", tab_guides: "Гайды", tab_files: "Файлы",
    kb_quote: "",
    kb_terms_title: "Термины", kb_terms_sub: "Основные термины из мира Little Nightmares и спидран-сцены.", kb_terms_total: "Всего терминов:",
    kb_guides_title: "Гайды", kb_guides_sub: "Подробные руководства по прохождению и техникам.",
    kb_files_title: "Файлы", kb_files_sub: "Полезные файлы для спидраннеров.",

    lb_title: "Лидерборд", lb_sub: "Очки по категориям: Any%, Any% Restricted, DLC и все IL (включая DLC).",
    lb_tab_ru: "Русскоязычная", lb_tab_world: "Мировая",
    th_rank: "#", th_player: "Игрок", th_total: "Сумма очков",

    stat_title: "Статистика",
    stat_updated: "Обновлено:",
    stat_total_players: "Всего игроков",
    stat_record: "Рекорд сообщества (очки)",

    hall_title: "Зал славы", hall_sub: "Известные игроки и исторические события комьюнити.",
    hall_players: "Игроки", hall_history: "История",
    hall_players_sub: "Те, кто оставил свой след в истории спидранов.", hall_history_sub: "Важные моменты в истории сообщества.", hall_empty: "Пока пусто",

    extra_title: "Дополнительно", extra_sub: "Новости, анонсы и разные интересные материалы.",
    extra_ph: "Раздел в разработке. Здесь появятся шаблоны для новостей, статей и необычных видео.",

    btn_info: "Доп. информация",
    modal_title: "Дополнительная информация",
    modal_p1: "Сайт разрабатывается одним человеком. Если вы нашли ошибку пишите в @GhhhostoBot в телеграмм, либо мне в дискорд - baki_drovosek.",
    modal_p2: "Если вы хотите чтобы я добавил ваш язык на сайт, пишите по тем же контактам, я добавлю любой.",
    modal_p3: "Если у вас есть идеи, смело предлагайте их. Этот сайт создан для комьюнити, так что каждый из вас может предложить что-то свое.",
    modal_p4: "ВЕСЬ английский перевод сделан переводчиком.",
    modal_ok: "Понятно",
    video_soon: "Видео скоро появится",
    download: "Скачать",
    data_not_loaded: "Данные не загружены. Запустите update_lb.py",

    sg_title: "Генератор Сплитов",
    sg_sub: "Собери свой идеальный лэйаут для LiveSplit в один клик.",
    sg_category: "1. Выбери категорию",
    sg_design: "2. Выбери оформление",
    sg_no_design: "Без дизайна",
    sg_dl_btn: "Скачать файлы",
    sg_chk_lss: "Включить сплиты (.lss)",
    sg_chk_lsl: "Включить лэйаут (.lsl)",
    sg_start_dl: "Скачать",
    sg_help_title: "Как это установить?",
    sg_help_sub: "Подробная инструкция в Базе Знаний."
  },
  en: {
    nav_home: "Home", nav_news: "News",
    nav_lb: "Leaderboard", nav_kb: "Knowledge Base", nav_hall: "Hall of Fame", nav_extra: "Extras",
    nav_lb_desc: "Ranks and player points", nav_kb_desc: "Terms, guides, files", nav_hall_desc: "Players and history", nav_extra_desc: "News and announcements",
    search_ph: "Search the site", back: "Home",
    footer_tg: "TG", footer_discord: "Discord",

    home_card_lb: "Best community results",
    home_card_kb: "Terms, guides and useful files",
    home_card_hall: "Great players and historical events",
    home_card_news: "Latest updates and announcements",

    dash_top: "Top Players",
    dash_top_link: "Go to leaderboard →",
    dash_news: "Latest news",
    dash_news_link: "All news →",
    news_title: "New record in Little Nightmares!",
    news_desc: "Ghhhosto sets a new record in Any% — 32:35!",

    discord_title: "Join our Discord!",
    discord_desc: "Chat, follow the news and participate in community life.",
    discord_btn: "Join →",

    news_title_page: "NEWS",
    news_subtitle: "Latest news and community updates",
    news_categories: "Categories",
    news_all: "All", news_empty: "No news in this category.", no_data: "No data",

    kb_title: "Knowledge Base", kb_sub: "All the necessary information to start speedrunning is collected here. Guides, explanations — everything is here.",
    tab_terms: "Terms", tab_guides: "Guides", tab_files: "Files",
    kb_quote: "",
    kb_terms_title: "Terms", kb_terms_sub: "Key terms from the world of Little Nightmares and the speedrun scene.", kb_terms_total: "Total terms:",
    kb_guides_title: "Guides", kb_guides_sub: "Detailed guides to the game and techniques.",
    kb_files_title: "Files", kb_files_sub: "Useful files for speedrunners.",

    lb_title: "Leaderboard", lb_sub: "Points by category: Any%, Any% Restricted, DLC and all ILs (including DLC).",
    lb_tab_ru: "Russian", lb_tab_world: "World",
    th_rank: "#", th_player: "Player", th_total: "Total",

    stat_title: "Statistics",
    stat_updated: "Updated:",
    stat_total_players: "Total players",
    stat_record: "Community record (points)",

    hall_title: "Hall of Fame", hall_sub: "Famous players and historical community events.",
    hall_players: "Players", hall_history: "History",
    hall_players_sub: "Those who left their mark on speedrunning history.", hall_history_sub: "Key moments in the community history.", hall_empty: "Nothing here yet",

    extra_title: "Extras", extra_sub: "News, announcements and various interesting materials.",
    extra_ph: "Section in development. Templates for news, articles and unusual videos will appear here.",

    btn_info: "More info",
    modal_title: "Additional Information",
    modal_p1: "The site is developed by one person. If you found a bug, write to @GhhhostoBot in Telegram, or to me on Discord - baki_drovosek.",
    modal_p2: "If you want me to add your language to the site, write to the same contacts, I will add any.",
    modal_p3: "If you have ideas, feel free to suggest them. This site is created for the community, so each of you can suggest something.",
    modal_p4: "THE ENTIRE English translation is made by a translator.",
    modal_ok: "Got it",
    video_soon: "Video coming soon",
    download: "Download",
    data_not_loaded: "Data not loaded. Run update_lb.py",

    sg_title: "Split Generator",
    sg_sub: "Build your perfect LiveSplit layout in one click.",
    sg_category: "1. Select Category",
    sg_design: "2. Select Design",
    sg_no_design: "No Design",
    sg_dl_btn: "Download Files",
    sg_chk_lss: "Include splits (.lss)",
    sg_chk_lsl: "Include layout (.lsl)",
    sg_start_dl: "Download",
    sg_help_title: "How to install?",
    sg_help_sub: "Detailed instructions in the Knowledge Base."
  }
};

function t(key) {
  const lang = localStorage.getItem('siteLang') || 'ru';
  return TRANSLATIONS[lang][key] || TRANSLATIONS['ru'][key] || key;
}

function applyLanguage(lang) {
  localStorage.setItem('siteLang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (TRANSLATIONS[lang][key]) el.textContent = TRANSLATIONS[lang][key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (TRANSLATIONS[lang][key]) el.innerHTML = TRANSLATIONS[lang][key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (TRANSLATIONS[lang][key]) el.placeholder = TRANSLATIONS[lang][key];
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    if (TRANSLATIONS[lang][key]) el.title = TRANSLATIONS[lang][key];
  });

  document.querySelectorAll('.lang-option').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });

  const ruTabs = document.querySelectorAll('[data-lb="ru"]');
  const worldTabs = document.querySelectorAll('[data-lb="world"]');

  if (lang === 'en') {
    ruTabs.forEach(tab => tab.style.display = 'none');
    const activeRu = document.querySelector('[data-lb="ru"].active');
    if (activeRu) {
      activeRu.classList.remove('active');
      if (worldTabs.length > 0) {
        worldTabs[0].classList.add('active');
        if (document.getElementById('lb-body')) renderLeaderboard('world');
        if (document.getElementById('dash-top-body')) renderDashboardTop('world');
      }
    }
  } else {
    ruTabs.forEach(tab => tab.style.display = '');
  }

  if (typeof window.refreshAllContent === 'function') window.refreshAllContent(lang);
}

(function () {
  try {
    const D = window.DATA || {};
    const terms = D.terms || [];
    const guides = D.guides || [];
    const files = D.files || [];
    const hall = D.hall || { players: [], events: [] };

    const esc = (s) => String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    const fmt = (n) => Number.isInteger(n) ? String(n) : Number(n).toFixed(1);

    function videoEmbed(url) {
      if (!url) return null;
      try {
        const u = new URL(url);
        const host = u.hostname.replace(/^(www\.|m\.)/, '');
        let id;
        if (host === 'youtu.be') id = u.pathname.slice(1);
        else if (host === 'youtube.com') {
          if (u.pathname === '/watch') id = u.searchParams.get('v');
          else if (['embed', 'shorts', 'live', 'v'].includes(u.pathname.split('/')[1])) id = u.pathname.split('/')[2];
        }
        if (id && /^[\w-]{11}$/.test(id)) return 'https://www.youtube-nocookie.com/embed/' + id;
        if (host === 'rutube.ru') {
          const parts = u.pathname.split('/').filter(Boolean);
          if (parts[0] === 'video' && /^[0-9a-f]{32}$/i.test(parts[1] || '')) return 'https://rutube.ru/play/embed/' + parts[1];
        }
      } catch {}
      return null;
    }

    function getLangVal(obj, lang) {
      if (typeof obj === 'string') return obj;
      return obj[lang] || obj['ru'] || '';
    }

    const tagLabel = (tag) => (localStorage.getItem('siteLang') || 'ru') === 'en' ? (TAG_NAMES_EN[tag] || tag) : tag;
    const newsText = (v) => getLangVal(v, localStorage.getItem('siteLang') || 'ru');

    function buildIndex() {
      const out = [];
      const lang = localStorage.getItem('siteLang') || 'ru';

      out.push({ title: t('nav_lb'), description: t('nav_lb_desc'), url: 'leaderboard.html', text: '' });
      out.push({ title: t('nav_kb'), description: t('nav_kb_desc'), url: 'kb.html', text: '' });
      out.push({ title: t('nav_hall'), description: t('nav_hall_desc'), url: 'hall.html', text: '' });
      out.push({ title: t('nav_news'), description: t('dash_news'), url: 'news.html', text: '' });

      for (const item of terms) {
        out.push({
          title: item.alt ? `${item.term} (${item.alt})` : item.term,
          description: getLangVal(item.definition, lang),
          url: `kb.html#${item.slug}`,
          text: (getLangVal(item.body, lang) || []).join(' ') + ' ' + (item.items || []).map(i => `${i.label} ${getLangVal(i.text, lang)}`).join(' '),
        });
      }
      for (const g of guides) out.push({ title: getLangVal(g.title, lang), description: getLangVal(g.description, lang), url: `kb.html#guide-${g.slug}`, text: '' });
      for (const f of files) out.push({ title: getLangVal(f.title, lang), description: getLangVal(f.description, lang), url: `kb.html#file-${f.slug}`, text: '' });
      for (const p of hall.players) out.push({ title: p.name, description: getLangVal(p.bio, lang) || '', url: `hall.html#player-${p.slug}`, text: '' });
      for (const e of hall.events) out.push({ title: getLangVal(e.title, lang), description: getLangVal(e.text, lang), url: `hall.html#event-${e.slug}`, text: '' });
      return out;
    }

    const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е');
    const stem = (t) => t.length >= 5 ? t.slice(0, Math.max(4, t.length - 2)) : t;

    let INDEX = buildIndex().map((e) => ({
      ...e,
      _title: norm(e.title),
      _hay: norm([e.title, e.description, e.text].filter(Boolean).join(' ')),
    }));

    function search(q, limit = 8) {
      const tokens = norm(q).split(/\s+/).filter(Boolean).map(stem);
      if (!tokens.length) return [];
      const hits = [];
      for (const item of INDEX) {
        if (!tokens.every(t => item._hay.includes(t))) continue;
        let score = 0;
        for (const t of tokens) {
          if (item._title.includes(t)) score += 2;
          if (item._title.startsWith(t)) score += 1;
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
        list.replaceChildren(); active = -1;
        const lang = localStorage.getItem('siteLang') || 'ru';
        const emptyText = root.dataset.empty || (lang === 'en' ? 'Nothing found' : 'Ничего не найдено');

        if (!results.length) {
          const li = document.createElement('li');
          li.className = 'empty'; li.textContent = emptyText;
          list.append(li);
        } else {
          for (const r of results) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = r.url;
            const t_el = document.createElement('strong'); t_el.textContent = r.title; a.append(t_el);
            if (r.description) { const d = document.createElement('span'); d.textContent = r.description; a.append(d); }
            li.append(a); list.append(li);
          }
        }
        list.hidden = false;
      }

      function setActive(i) {
        const links = [...list.querySelectorAll('a')];
        if (!links.length) return;
        active = (i + links.length) % links.length;
        links.forEach((l, k) => l.classList.toggle('active', k === active));
        links[active].scrollIntoView({ block: 'nearest' });
      }

      input.addEventListener('input', () => {
        const q = input.value;
        if (!q.trim()) return close();
        render(search(q));
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { close(); input.blur(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
        else if (e.key === 'Enter') {
          const links = list.querySelectorAll('a');
          const target = links[active] ?? links[0];
          if (target) { e.preventDefault(); window.location.href = target.href; }
        }
      });
      document.addEventListener('click', (e) => { if (!root.contains(e.target)) close(); });
    }

    function initTabs() {
      const buttons = [...document.querySelectorAll('[data-tab-btn]')];
      const panels = [...document.querySelectorAll('[data-tab-panel]')];
      if (!buttons.length) return;

      function activate(name) {
        buttons.forEach(b => b.classList.toggle('active', b.dataset.tabBtn === name));
        panels.forEach(p => p.hidden = p.dataset.tabPanel !== name);
      }
      buttons.forEach(b => b.addEventListener('click', () => activate(b.dataset.tabBtn)));
      return activate;
    }

    function renderTerms() {
      const chips = document.getElementById('terms-chips');
      const track = document.getElementById('terms-track');
      if (!chips || !track) return;
      const lang = localStorage.getItem('siteLang') || 'ru';

      chips.innerHTML = '';
      track.innerHTML = '';
      const totalEl = document.getElementById('terms-total');
      if (totalEl) totalEl.textContent = terms.length;

      terms.forEach((item, i) => {
        const chip = document.createElement('button');
        chip.className = 'chip'; chip.dataset.index = i; chip.dataset.chip = '';
        chip.textContent = item.term;
        chips.append(chip);

        const slide = document.createElement('div');
        slide.className = 'slide'; slide.id = item.slug;

        const body = getLangVal(item.body, lang) || [];
        const items = item.items || [];

        slide.innerHTML = `
          <article class="term-card">
            <h2 class="term-name">${esc(item.term)}</h2>
            ${item.alt ? `<p class="term-alt">${esc(item.alt)}</p>` : ''}
            <p class="term-def">${esc(getLangVal(item.definition, lang))}</p>
            ${body.map(p => `<p class="term-body">${esc(p)}</p>`).join('')}
            ${item.items ? `<ul class="term-items">${items.map(it => `<li><strong>${esc(it.label)}</strong><span>${esc(getLangVal(it.text, lang))}</span></li>`).join('')}</ul>` : ''}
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

      function arm(ms) { clearTimeout(timer); timer = setTimeout(() => (target = null), ms); }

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
        target = idx; arm(300);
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
          const total = slides().length;
          if (!total) return;
          const idx = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / track.clientWidth)));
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
      const isTerm = !!termsSec && terms.some(t => t.slug === id);
      const el = isTerm ? termsSec : (/^(guide|file|player|event)-/.test(id) ? document.getElementById(id) : null);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: isTerm ? 'start' : 'center' }), 80);
    }

    function renderGuides() {
      const el = document.getElementById('guides-list');
      if (!el) return;
      const lang = localStorage.getItem('siteLang') || 'ru';
      const play = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
      el.innerHTML = guides.map(g => {
        const embed = videoEmbed(g.video);
        return `
          <article class="guide" id="guide-${esc(g.slug)}">
            <div class="guide-media">
              ${embed ? `<iframe src="${embed}" loading="lazy" allowfullscreen></iframe>` : `<div class="video-ph">${play}</div>`}
            </div>
            <h3>${esc(getLangVal(g.title, lang))}</h3>
            <p>${esc(getLangVal(g.description, lang))}</p>
            ${embed ? '' : `<span class="guide-soon">${t('video_soon')}</span>`}
          </article>`;
      }).join('');
    }

    function renderFiles() {
      const el = document.getElementById('files-list');
      if (!el) return;
      const lang = localStorage.getItem('siteLang') || 'ru';
      el.innerHTML = files.map(f => `
        <article class="file" id="file-${esc(f.slug)}">
          <div class="file-icon"><span>${esc(f.format || 'FILE')}</span></div>
          <h3>${esc(getLangVal(f.title, lang))}</h3>
          <p>${esc(getLangVal(f.description, lang))}</p>
          ${f.size ? `<span class="file-meta">${esc(f.size)}</span>` : ''}
          <a class="btn" href="${esc(f.url || '#')}" download>${t('download')}</a>
        </article>`).join('');
    }

    function renderLeaderboard(which) {
      const tbody = document.getElementById('lb-body');
      const table = document.getElementById('lb-table');
      if (!tbody || !table) return;

      const catCols = table.querySelectorAll('.col-cat');
      catCols.forEach(col => col.style.display = 'none');

      let rows = [];
      let isWorld = which === 'world';

      if (isWorld) {
        if (window.WORLD_DATA && window.WORLD_DATA.length > 0) rows = window.WORLD_DATA;
        else {
          tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:20px;">${t('data_not_loaded')}</td></tr>`;
          return;
        }
      } else {
        if (window.RU_DATA && window.RU_DATA.length > 0) rows = window.RU_DATA;
        else {
          tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:20px;">${t('data_not_loaded')}</td></tr>`;
          return;
        }
      }

      const playersCountEl = document.getElementById('stat-players');
      const recordEl = document.getElementById('stat-record');
      const dateEl = document.getElementById('last-updated');
      const lang = localStorage.getItem('siteLang') || 'ru';

      if (playersCountEl) playersCountEl.textContent = rows.length;
      if (recordEl && rows.length > 0) {
        recordEl.textContent = fmt(rows[0].points);
      }
      if (dateEl) {
        const now = new Date();
        const locale = lang === 'en' ? 'en-US' : 'ru-RU';
        const dateStr = now.toLocaleDateString(locale);
        const timeStr = now.toLocaleTimeString(locale, {hour: '2-digit', minute:'2-digit'});
        const prefix = lang === 'en' ? 'Updated:' : 'Обновлено:';
        dateEl.textContent = `${prefix} ${dateStr} ${timeStr}`;
      }

      tbody.innerHTML = rows.map((p, i) => {
        let rankClass = '';
        if (i === 0) rankClass = 'rank-1';
        else if (i === 1) rankClass = 'rank-2';
        else if (i === 2) rankClass = 'rank-3';

        let avatarHtml = '';
        if (p.avatar && p.avatar.trim() !== '') {
          avatarHtml = `<img src="${esc(p.avatar)}" alt="" onerror="this.style.display='none'">`;
        } else {
          avatarHtml = `<svg style="width:24px;height:24px;fill:var(--muted);flex-shrink:0;" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
        }

        return `
          <tr>
            <td class="rank ${rankClass}">${i + 1}</td>
            <td>
              <div class="player-cell">
                ${avatarHtml}
                <span>${esc(p.name)}</span>
              </div>
            </td>
            <td class="total">${fmt(p.points)}</td>
          </tr>`;
      }).join('');
    }

    function renderDashboardTop(which) {
      const tbody = document.getElementById('dash-top-body');
      if (!tbody) return;

      let rows = [];
      let isWorld = which === 'world';

      if (isWorld) {
        if (window.WORLD_DATA && window.WORLD_DATA.length > 0) rows = window.WORLD_DATA;
      } else {
        if (window.RU_DATA && window.RU_DATA.length > 0) rows = window.RU_DATA;
      }

      if (rows.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:20px;">${esc(t('no_data'))}</td></tr>`;
        return;
      }

      const top5 = rows.slice(0, 5);

      tbody.innerHTML = top5.map((p, i) => {
        let rankClass = '';
        if (i === 0) rankClass = 'gold';
        else if (i === 1) rankClass = 'silver';
        else if (i === 2) rankClass = 'bronze';

        let avatarHtml = '';
        if (p.avatar && p.avatar.trim() !== '') {
          avatarHtml = `<img src="${esc(p.avatar)}" alt="" onerror="this.style.display='none'">`;
        } else {
          avatarHtml = `<svg style="width:24px;height:24px;fill:var(--muted);" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
        }

        return `
          <tr>
            <td><span class="rank ${rankClass}">${i + 1}</span></td>
            <td class="player-cell">${avatarHtml}<span>${esc(p.name)}</span></td>
            <td class="points">${fmt(p.points)}</td>
          </tr>`;
      }).join('');
    }

    function renderDashboardLatestNews() {
      const container = document.getElementById('dash-latest-news-content');
      if (!container || NEWS_DATA.length === 0) return;

      const news = NEWS_DATA[0];
      container.innerHTML = `
        <div class="news-img"></div>
        <div class="news-text">
          <h4>${esc(newsText(news.title))}</h4>
          <p>${esc(newsText(news.desc))}</p>
          <span class="news-date">${esc(news.date)}</span>
        </div>
      `;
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
      NEWS_DATA.forEach(news => {
        counts[news.tag] = (counts[news.tag] || 0) + 1;
      });

      const tags = Object.keys(counts);
      let categoriesHTML = `<li class="${activeTag === 'all' ? 'active' : ''}" data-tag="all"><span>${esc(t('news_all'))}</span> <span class="count">${NEWS_DATA.length}</span></li>`;
      tags.forEach(tag => {
        categoriesHTML += `<li class="${activeTag === tag ? 'active' : ''}" data-tag="${esc(tag)}"><span>${esc(tagLabel(tag))}</span> <span class="count">${counts[tag]}</span></li>`;
      });
      categoriesEl.innerHTML = categoriesHTML;

      const filtered = activeTag === 'all' ? NEWS_DATA : NEWS_DATA.filter(n => n.tag === activeTag);

      if (filtered.length === 0) {
        container.innerHTML = `<p style="color:var(--muted); text-align:center; padding: 20px;">${esc(t('news_empty'))}</p>`;
      } else {
        container.innerHTML = filtered.map(n => `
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
          </article>
        `).join('');

        container.querySelectorAll('.news-card').forEach(card => {
          card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            const news = NEWS_DATA.find(x => x.id === id);
            if (news) openNewsModal(news);
          });
        });
      }

      categoriesEl.querySelectorAll('li').forEach(li => {
        li.addEventListener('click', () => {
          renderNewsPage(li.dataset.tag);
        });
      });
    }

    function renderHall() {
      const playersEl = document.getElementById('hall-players');
      const eventsEl = document.getElementById('hall-events');
      const lang = localStorage.getItem('siteLang') || 'ru';
      const empty = `<p class="hall-empty">${esc(t('hall_empty'))}</p>`;
      const crown = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 5l4.5 5L12 3l5.5 7L22 5l-2 14H4L2 5z"/></svg>';

      const avatar = (p) => p.avatar && /^https?:\/\//i.test(p.avatar)
        ? `<span class="avatar"><img src="${esc(p.avatar)}" alt="" onerror="this.remove()"></span>`
        : `<span class="avatar">${esc(String(p.name || '?').trim().charAt(0).toUpperCase())}</span>`;
      const links = (p) => p.links ? `<p class="player-links">${Object.entries(p.links)
        .filter(([, v]) => /^https?:\/\//i.test(v))
        .map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)}</a>`).join('')}</p>` : '';
      const country = (p) => p.country ? `<span class="player-country">${esc(p.country)}</span>` : '';

      if (playersEl) {
        const list = hall.players || [];
        if (!list.length) playersEl.innerHTML = empty;
        else {
          const top = list.slice(0, 3);
          const order = top.length >= 3 ? [1, 0, 2] : top.length === 2 ? [1, 0] : [0];
          const podium = order.map(i => {
            const p = top[i];
            return `
              <article class="pod pod-${i + 1}" id="player-${esc(p.slug)}">
                <span class="pod-rank">${crown}${i + 1}</span>
                ${avatar(p)}
                <h3>${esc(p.name)}</h3>
                ${country(p)}
                <p class="pod-bio">${esc(getLangVal(p.bio, lang) || '')}</p>
                ${links(p)}
              </article>`;
          }).join('');
          const rest = list.slice(3).map((p, k) => `
            <article class="hall-row" id="player-${esc(p.slug)}">
              <span class="hall-row-rank">${k + 4}</span>
              ${avatar(p)}
              <div class="hall-row-main">
                <h3>${esc(p.name)}</h3>
                <p>${esc(getLangVal(p.bio, lang) || '')}</p>
              </div>
              ${country(p)}
              ${links(p)}
            </article>`).join('');
          playersEl.innerHTML = `<div class="podium">${podium}</div>${rest ? `<div class="hall-rows">${rest}</div>` : ''}`;
        }
      }

      if (eventsEl) {
        const list = hall.events || [];
        eventsEl.innerHTML = list.length ? list.map(e => `
          <article class="event" id="event-${esc(e.slug)}">
            <span class="event-date">${esc(e.date || '')}</span>
            <div class="event-card">
              <h3>${esc(getLangVal(e.title, lang))}</h3>
              <p>${esc(getLangVal(e.text, lang))}</p>
            </div>
          </article>`).join('') : empty;
      }
    }

    function initSplitGenerator() {
      const catBtns = document.querySelectorAll('#sg-categories .sg-option');
      const designBtns = document.querySelectorAll('#sg-designs .sg-design');
      const dlBtn = document.getElementById('btn-start-download');
      const chkLss = document.getElementById('chk-lss');
      const chkLsl = document.getElementById('chk-lsl');

      if (!catBtns.length || !dlBtn) return;

      let currentCat = 'any';
      let currentDesign = 'default';

      const SPLIT_MAP = {
        'any': {
          'default': { splits: 'splits/any_default.lss', layout: 'splits/any_default.lsl' },
          'theme1':  { splits: 'splits/any_yellow.lss', layout: 'splits/any_yellow.lsl' },
          'theme2':  { splits: 'splits/any_purple.lss', layout: 'splits/any_purple.lsl' },
          'theme3':  { splits: 'splits/any_green.lss', layout: 'splits/any_green.lsl' }
        },
        'restricted': {
          'default': { splits: 'splits/rest_default.lss', layout: 'splits/rest_default.lsl' },
          'theme1':  { splits: 'splits/rest_yellow.lss', layout: 'splits/rest_yellow.lsl' },
          'theme2':  { splits: 'splits/rest_purple.lss', layout: 'splits/rest_purple.lsl' },
          'theme3':  { splits: 'splits/rest_green.lss', layout: 'splits/rest_green.lsl' }
        },
        'nomes': {
          'default': { splits: 'splits/Any_DEF.lss', layout: 'splits/Any_DEFL.lsl' },
          'theme1':  { splits: 'splits/nomes_yellow.lss', layout: 'splits/nomes_yellow.lsl' },
          'theme2':  { splits: 'splits/nomes_purple.lss', layout: 'splits/nomes_purple.lsl' },
          'theme3':  { splits: 'splits/nomes_green.lss', layout: 'splits/nomes_green.lsl' }
        },
        '100': {
          'default': { splits: 'splits/100_default.lss', layout: 'splits/100_default.lsl' },
          'theme1':  { splits: 'splits/100_yellow.lss', layout: 'splits/100_yellow.lsl' },
          'theme2':  { splits: 'splits/100_purple.lss', layout: 'splits/100_purple.lsl' },
          'theme3':  { splits: 'splits/100_green.lss', layout: 'splits/100_green.lsl' }
        },
        'dlc': {
          'default': { splits: 'splits/dlc_default.lss', layout: 'splits/dlc_default.lsl' },
          'theme1':  { splits: 'splits/dlc_yellow.lss', layout: 'splits/dlc_yellow.lsl' },
          'theme2':  { splits: 'splits/dlc_purple.lss', layout: 'splits/dlc_purple.lsl' },
          'theme3':  { splits: 'splits/dlc_green.lss', layout: 'splits/dlc_green.lsl' }
        },
        'rope': {
          'default': { splits: 'splits/rope_default.lss', layout: 'splits/rope_default.lsl' },
          'theme1':  { splits: 'splits/rope_yellow.lss', layout: 'splits/rope_yellow.lsl' },
          'theme2':  { splits: 'splits/rope_purple.lss', layout: 'splits/rope_purple.lsl' },
          'theme3':  { splits: 'splits/rope_green.lss', layout: 'splits/rope_green.lsl' }
        }
      };

      catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          catBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentCat = btn.dataset.cat;
        });
      });

      designBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          designBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentDesign = btn.dataset.design;
        });
      });

      dlBtn.addEventListener('click', () => {
        const files = SPLIT_MAP[currentCat]?.[currentDesign];

        if (!files) {
          alert(localStorage.getItem('siteLang') === 'en' ? 'Files for this combination are not uploaded yet!' : 'Файлы для этой комбинации еще не загружены!');
          return;
        }

        const shouldDownloadLss = chkLss.checked;
        const shouldDownloadLsl = chkLsl.checked;

        if (!shouldDownloadLss && !shouldDownloadLsl) {
          alert(localStorage.getItem('siteLang') === 'en' ? 'Select at least one file!' : 'Выбери хотя бы один файл!');
          return;
        }

        const triggerDownload = (url, filename) => {
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        };

        if (shouldDownloadLss) {
          const fileName = files.splits.split('/').pop();
          triggerDownload(files.splits, fileName);
        }

        if (shouldDownloadLsl) {
          setTimeout(() => {
            const fileName = files.layout.split('/').pop();
            triggerDownload(files.layout, fileName);
          }, 500);
        }
      });
    }

    window.refreshAllContent = function(lang) {
      INDEX = buildIndex().map((e) => ({
        ...e,
        _title: norm(e.title),
        _hay: norm([e.title, e.description, e.text].filter(Boolean).join(' ')),
      }));

      if (document.getElementById('lb-body')) {
        const activeTab = document.querySelector('[data-lb].active');
        renderLeaderboard(activeTab ? activeTab.dataset.lb : 'world');
      }
      if (document.getElementById('terms-track')) { renderTerms(); initDeck(); }
      if (document.getElementById('guides-list')) renderGuides();
      if (document.getElementById('files-list')) renderFiles();
      if (document.getElementById('hall-players')) renderHall();
      if (document.getElementById('dash-top-body')) {
        const activeDashTab = document.querySelector('.dash-tabs .active');
        renderDashboardTop(activeDashTab ? activeDashTab.dataset.lb : 'world');
      }
      if (document.getElementById('dash-latest-news-content')) {
        renderDashboardLatestNews();
      }
      if (document.getElementById('news-list-container')) {
        const activeLi = document.querySelector('#news-categories-container li.active');
        renderNewsPage(activeLi ? activeLi.dataset.tag : 'all');
      }
    };

    document.addEventListener('DOMContentLoaded', () => {
      try {
        const infoModalContent = document.querySelector('#info-modal .modal-content');
        if (infoModalContent) {
          const form = infoModalContent.querySelector('form');
          if (form && !infoModalContent.querySelector('[data-i18n="modal_p4"]')) {
            const p = document.createElement('p');
            p.setAttribute('data-i18n', 'modal_p4');
            infoModalContent.insertBefore(p, form);
          }
        }

        const currentLang = localStorage.getItem('siteLang') || 'ru';
        applyLanguage(currentLang);

        const langSwitcher = document.getElementById('lang-switcher');
        const langBtn = langSwitcher?.querySelector('.lang-btn');
        const langOptions = langSwitcher?.querySelectorAll('.lang-option');

        if (langBtn && langSwitcher) {
          langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langSwitcher.classList.toggle('open');
          });
          document.addEventListener('click', (e) => {
            if (!langSwitcher.contains(e.target)) langSwitcher.classList.remove('open');
          });

          langOptions.forEach(opt => {
            opt.addEventListener('click', () => {
              const lang = opt.dataset.lang;
              applyLanguage(lang);
              langSwitcher.classList.remove('open');
            });
          });
        }

        initSearch();
        const activateTab = initTabs();
        if (document.getElementById('terms-track')) {
           renderTerms();
           initDeck();
        }
        if (document.getElementById('guides-list')) renderGuides();
        if (document.getElementById('files-list')) renderFiles();
        if (document.getElementById('hall-players')) renderHall();
        initSplitGenerator();

        if (document.getElementById('dash-latest-news-content')) {
          renderDashboardLatestNews();
        }

        if (document.getElementById('news-list-container')) {
          renderNewsPage('all');
        }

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

        const lbRoot = document.querySelector('[data-leaderboard]');
        if (lbRoot) {
          lbRoot.querySelectorAll('[data-lb]').forEach(b => {
            b.classList.toggle('active', b.dataset.lb === 'world');
          });
          renderLeaderboard('world');

          lbRoot.querySelectorAll('[data-lb]').forEach(btn => {
            btn.addEventListener('click', () => {
              lbRoot.querySelectorAll('[data-lb]').forEach(b => b.classList.toggle('active', b === btn));
              renderLeaderboard(btn.dataset.lb);
            });
          });
        }

        initKbNav();
        revealHash();
        window.addEventListener('hashchange', revealHash);

        if (activateTab && location.hash) {
          const h = location.hash.slice(1);
          if (h.startsWith('guide-')) activateTab('guides');
          else if (h.startsWith('file-')) activateTab('files');
          else activateTab('terms');
        }

        const infoBtn = document.getElementById('info-btn');
        const infoModal = document.getElementById('info-modal');
        if (infoBtn && infoModal) {
          infoBtn.addEventListener('click', () => infoModal.showModal());
          infoModal.addEventListener('click', (e) => {
            if (e.target === infoModal) infoModal.close();
          });
        }

        const newsModal = document.getElementById('news-modal');
        if (newsModal) {
          newsModal.addEventListener('click', (e) => {
            if (e.target === newsModal) newsModal.close();
          });
        }

      } catch (err) {
        console.error('Ошибка при инициализации сайта:', err);
      }
    });
  } catch (e) {
    console.error('Критическая ошибка app.js:', e);
  }
})();

(function () {
  const mark = () => setTimeout(() => document.documentElement.classList.add('ready'), 1800);
  if (document.readyState === 'complete') mark(); else window.addEventListener('load', mark);
})();

/* ============================================================
   AUTH (Discord OAuth via Supabase)
   Изменения относительно старой версии:
   - loadProfile() дедуплицируется через profilePromise (не плодит запросы)
   - retry: 2 попытки × 8s вместо 3 × 15s
   - writeCache() не обновляет ts, если свежих данных нет
   - onAuthStateChange вызывает loadProfile() только при смене user.id
   - lock использует navigator.locks (если есть) вместо пустой заглушки
   - LNAuth.loadProfile экспортирован для profile.js
   ============================================================ */
(function () {
  const SB_URL = 'https://fcrpmlvjdcjbpbxzfuog.supabase.co';
  const SB_KEY = 'sb_publishable_Yjj7ZNCtuR59rPcEqx3uqQ_yN01LwDC';
  const LIB = 'supabase.min.js';
  const CACHE_KEY = 'ln_auth_cache_v1';
  const PROFILE_TIMEOUT = 8000;
  const PROFILE_RETRIES = 2;

  const L = {
    ru: { login: 'Войти', logout: 'Выйти', profile: 'Мой профиль' },
    en: { login: 'Log in', logout: 'Log out', profile: 'My profile' },
  };
  const lang = () => { try { return localStorage.getItem('siteLang') || 'ru'; } catch (e) { return 'ru'; } };
  const tt = (k) => (L[lang()] || L.ru)[k];

  let sb = null; let session = null; let profile = null;
  let profilePromise = null;     // идущий сетевой запрос (дедуп)
  let profileToken = 0;          // инвалидация устаревших ответов
  const listeners = [];

  const DISCORD = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/></svg>';

  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

  function readCache() {
    try { const c = JSON.parse(localStorage.getItem(CACHE_KEY)); return (c && c.uid) ? c : null; } catch (e) { return null; }
  }

  /**
   * Если p === null ИЛИ не объект с id — НЕ обновляем ts, чтобы кеш можно было
   * отличить от «свежезагруженного». Также сохраняем прежние name/avatar/row.
   */
  function writeCache(s, p) {
    try {
      const prev = readCache() || {};
      const meta = (s && s.user && s.user.user_metadata) || {};
      const hasFresh = p && typeof p === 'object' && p.id;
      const name = (p && (p.display_name || p.username)) || meta.full_name || meta.name || prev.name || 'user';
      const avatar = (p && p.avatar_url) || meta.avatar_url || prev.avatar || null;
      const row = hasFresh ? p : (prev.row || null);
      const ts = hasFresh ? Date.now() : (prev.ts || 0);
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        uid: s.user.id, name: String(name), avatar: avatar || null, ts, row,
      }));
    } catch (e) {}
  }

  function profileCache() {
    const c = readCache();
    return (c && c.row && c.uid && c.row.id === c.uid) ? c.row : null;
  }
  function clearCache() { try { localStorage.removeItem(CACHE_KEY); } catch (e) {} }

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

  try { if (/[?&]error/.test(location.search)) history.replaceState(null, '', location.pathname); } catch (e) {}

  const ready = new Promise((resolve) => {
    const go = () => {
      try {
        sb = window.supabase.createClient(SB_URL, SB_KEY, {
          auth: {
            flowType: 'pkce',
            persistSession: true,
            detectSessionInUrl: true,
            autoRefreshToken: true,
            // Используем Web Locks API, если доступен; иначе — без блокировки.
            lock: (name, _t, fn) =>
              (typeof navigator !== 'undefined' && navigator.locks && navigator.locks.request)
                ? navigator.locks.request(name, fn)
                : fn(),
          },
        });
      } catch (e) { sb = null; }
      resolve(sb);
    };
    if (window.supabase) return go();
    const s = document.createElement('script'); s.src = LIB; s.onload = go; s.onerror = () => resolve(null); document.head.append(s);
  });

  function resetProfile() {
    profileToken++;
    profilePromise = null;
    profile = null;
  }

  /**
   * Идемпотентная загрузка профиля.
   * - Если запрос уже идёт — вернёт тот же promise (никаких параллельных запросов).
   * - При SIGNED_IN от OAuth вызывается ровно один раз.
   * - Быстрый fail: 8s × 2 попытки, не блокирует UI — profile.js отрисует кеш.
   */
  async function loadProfile() {
    if (profilePromise) return profilePromise;
    if (!sb || !session) return;
    const my = ++profileToken;
    const promise = (async () => {
      for (let attempt = 1; attempt <= PROFILE_RETRIES; attempt++) {
        try {
          const { data, error } = await withTimeout(
            sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle(),
            PROFILE_TIMEOUT
          );
          if (my !== profileToken) return;
          if (error) throw error;
          profile = data || null;
          writeCache(session, profile);
          return;
        } catch (e) {
          if (my !== profileToken) return;
          if (attempt < PROFILE_RETRIES) {
            await new Promise((r) => setTimeout(r, 400));
          }
        }
      }
    })();
    profilePromise = promise;
    try { await promise; } finally { if (profilePromise === promise) profilePromise = null; }
  }

  async function login() {
    if (!sb) return;
    await sb.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: location.origin + location.pathname } });
  }
  async function logout() {
    clearCache();
    resetProfile();
    if (sb) { try { await withTimeout(sb.auth.signOut(), 5000); } catch (e) {} }
    session = null;
    render(); listeners.forEach((f) => f());
  }

  let slot = null;
  function render() {
    const host = document.querySelector('.nav-controls'); if (!host) return;
    if (!slot) { slot = document.createElement('div'); slot.className = 'auth-slot'; host.append(slot); }
    slot.replaceChildren();
    if (!session) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'auth-btn'; b.innerHTML = DISCORD;
      const sp = document.createElement('span'); sp.textContent = tt('login'); b.append(sp); b.addEventListener('click', login); slot.append(b); return;
    }
    const meta = session.user.user_metadata || {};
    const name = (profile && (profile.display_name || profile.username)) || meta.full_name || meta.name || 'user';
    const av = (profile && profile.avatar_url) || meta.avatar_url || (readCache() || {}).avatar;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'auth-user'; b.setAttribute('aria-haspopup', 'true');
    const img = document.createElement('span'); img.className = 'auth-ava';
    if (av && /^https:\/\//.test(av)) { const i = document.createElement('img'); i.src = av; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => i.remove(); img.append(i); } else img.textContent = String(name).charAt(0).toUpperCase();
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

  // 1) Мгновенный рендер из кеша
  session = cacheSession();
  render();

  ready.then(async () => {
    if (!sb) { session = null; render(); return; }
    // 2) Получаем реальную сессию (таймаут 8с; при таймауте — локальная копия)
    try {
      const g = await withTimeout(sb.auth.getSession(), 8000);
      session = g.data.session;
    } catch (e) {
      session = readStoredSession();
    }
    // 3) Рисуем то, что знаем (метаданные Discord), профиль — в фоне
    render(); listeners.forEach((f) => f());
    if (session) loadProfile().then(() => { render(); listeners.forEach((f) => f()); });

    sb.auth.onAuthStateChange((ev, s) => {
      if (ev === 'INITIAL_SESSION') return;
      if (ev === 'SIGNED_OUT') {
        clearCache(); resetProfile(); session = null;
        render(); listeners.forEach((f) => f()); return;
      }
      const prevId = session && session.user && session.user.id;
      const nextId = s && s.user && s.user.id;
      session = s;
      // Грузим профиль только при фактической смене пользователя
      if (s && prevId !== nextId) {
        resetProfile();
        writeCache(s, null);
        loadProfile().then(() => { render(); listeners.forEach((f) => f()); });
      } else {
        render();
      }
    });
  });

  window.LNAuth = {
    ready, login, logout, render,
    sb: () => sb, session: () => session, profile: () => profile,
    loadProfile,           // ← для profile.js
    profileCache,
    onChange: (f) => listeners.push(f),
  };
})();
