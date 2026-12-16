(function () {
  const { esc } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');

  const L = {
    ru: {
      rankTitle: 'Позиция в рейтинге', world: 'Мировая таблица', leader: 'Текущий лидер мирового рейтинга',
      toNext: 'До места #{rank} ({name}) осталось {pts} очков', pts: 'очков',
      achTitle: 'Достижения', showAll: 'Все достижения', special: 'Особенные', runs: 'Кол-во забегов',
      earned: '{n} из {total}', progress: 'Прогресс', locked: 'Не получено', received: 'Получено',
      recentTitle: 'Последние улучшения', noRecent: 'Улучшений пока нет.',
    },
    en: {
      rankTitle: 'Leaderboard standing', world: 'World leaderboard', leader: 'Current world leaderboard leader',
      toNext: '{pts} pts to #{rank} ({name})', pts: 'pts',
      achTitle: 'Achievements', showAll: 'All achievements', special: 'Special', runs: 'Run count',
      earned: '{n} of {total}', progress: 'Progress', locked: 'Locked', received: 'Earned',
      recentTitle: 'Recent improvements', noRecent: 'No improvements yet.',
    },
  };

  const tr = (k) => (L[lang()] || L.ru)[k];

  const ICONS = {
    welcome: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5M9 21v-6h6v6"/></svg>',
    social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/></svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="14" r="6"/><path d="M8.5 8.5L6 2h5l1 3 1-3h5l-2.5 6.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.1-5.5-2.9-5.5 2.9 1-6.1L3 9.5l6.3-.9z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5z"/></svg>',
    maw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 5l9 6 9-6v14H3z"/><path d="M7 15h10M8 11l1 2 1.5-2 1.5 2 1.5-2 1.5 2 1-2"/></svg>',
    prison: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 3v18M15 3v18M4 9h16"/></svg>',
    hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M7 11V6a1.5 1.5 0 0 1 3 0v5M10 11V4.5a1.5 1.5 0 0 1 3 0V11M13 11V5.5a1.5 1.5 0 0 1 3 0V12M16 12V8a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.5-1.7L7 14"/></svg>',
    chef: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 13a4 4 0 1 1 1.5-7.7A4.5 4.5 0 0 1 16 5.5a4 4 0 0 1 2 7.5v6H6v-6z"/><path d="M6 16h12M9 16v3M15 16v3"/></svg>',
    statue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l5 5-2 11H9L7 8l5-5z"/><path d="M6 21h12M9 14h6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',
    tourist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7l4.5 4L12 5l4.5 6L21 7l-2 11H5L3 7z"/></svg>',
    exwr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7l4.5 4L12 5l4.5 6L21 7l-2 11H5L3 7z"/><path d="M4 4l16 16"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>',
    sword: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M14 4l6-1-1 6L8 20l-3-3L14 4z"/><path d="M4 14l6 6M6 12l6 6"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4"/><rect x="5" y="12" width="14" height="9"/><path d="M12 8v13M12 8s-4 0-4-2.5A1.5 1.5 0 0 1 10.5 4C12 4 12 8 12 8zm0 0s4 0 4-2.5A1.5 1.5 0 0 0 13.5 4C12 4 12 8 12 8z"/></svg>',
    gavel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 6l5 5-2.5 2.5-5-5L13 6zM4 20l7-7M3 17l4 4"/></svg>',
    run: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17h5l2-5 3 3h6"/><circle cx="15" cy="6" r="2.2"/></svg>',
    hermit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 19V9l8-5 8 5v10"/><path d="M9 19v-6h6v6M9 9h6"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  };

  const SUB_ICONS = {
    sub40: ICONS.bolt, sub35: ICONS.bolt, sub34: ICONS.bolt, sub33: ICONS.bolt, sub32: ICONS.bolt, sub31: ICONS.bolt,
  };

  function buildCatalog() {
    return [
      { id: 'welcome', group: 'special', icon: ICONS.welcome, glow: false,
        ru: ['Добро пожаловать', 'Зарегистрироваться на сайте'], en: ['Welcome', 'Register on the site'], check: () => ({ on: true }) },
      { id: 'socialite', group: 'special', icon: ICONS.social, glow: false,
        ru: ['Медийка', 'Привязать 3 соцсети'], en: ['Socialite', 'Link 3 social media accounts'],
        check: (c) => ({ on: c.socials >= 3, cur: c.socials, max: 3 }) },
      { id: 'fluke', group: 'special', icon: ICONS.bolt, glow: false,
        ru: ['Это флюк?', 'Улучшить личный рекорд более чем на 2 минуты'], en: ['Is that a fluke?', 'Improve a PB by more than 2 minutes'],
        check: (c) => ({ on: c.bigFluke }) },
      { id: 'sub40', group: 'special', icon: SUB_ICONS.sub40, glow: false,
        ru: ['Sub-40', 'Пройти Any% быстрее 40:00'], en: ['Sub-40', 'Finish Any% under 40:00'],
        check: (c) => ({ on: c.bestAny != null && c.bestAny < 2400, note: c.anyNote }) },
      { id: 'sub35', group: 'special', icon: SUB_ICONS.sub35, glow: false,
        ru: ['Sub-35', 'Пройти Any% быстрее 35:00'], en: ['Sub-35', 'Finish Any% under 35:00'],
        check: (c) => ({ on: c.bestAny != null && c.bestAny < 2100, note: c.anyNote }) },
      { id: 'sub34', group: 'special', icon: SUB_ICONS.sub34, glow: false,
        ru: ['Sub-34', 'Пройти Any% быстрее 34:00'], en: ['Sub-34', 'Finish Any% under 34:00'],
        check: (c) => ({ on: c.bestAny != null && c.bestAny < 2040, note: c.anyNote }) },
      { id: 'sub33', group: 'special', icon: SUB_ICONS.sub33, glow: true,
        ru: ['Sub-33', 'Пройти Any% быстрее 33:00'], en: ['Sub-33', 'Finish Any% under 33:00'],
        check: (c) => ({ on: c.bestAny != null && c.bestAny < 1980, note: c.anyNote }) },
      { id: 'sub32', group: 'special', icon: SUB_ICONS.sub32, glow: true,
        ru: ['Sub-32', 'Пройти Any% быстрее 32:00'], en: ['Sub-32', 'Finish Any% under 32:00'],
        check: (c) => ({ on: c.bestAny != null && c.bestAny < 1920, note: c.anyNote }) },
      { id: 'sub31', group: 'special', icon: SUB_ICONS.sub31, glow: true,
        ru: ['Невозможное возможно', 'Пройти Any% быстрее 31:00'], en: ['The Impossible is Possible', 'Finish Any% under 31:00'],
        check: (c) => ({ on: c.bestAny != null && c.bestAny < 1860, note: c.anyNote }) },
      { id: 'first_wr', group: 'special', icon: ICONS.crown, glow: false,
        ru: ['Лучший из лучших', 'Поставить свой первый мировой рекорд'], en: ['Best of the Best', 'Set your first World Record'],
        check: (c) => ({ on: c.hasWR }) },
      { id: 'ex_wr', group: 'special', icon: ICONS.exwr, glow: false,
        ru: ['Экс-рекорд', 'Иметь бывший мировой рекорд'], en: ['Former Champion', 'Hold a former World Record'],
        check: (c) => ({ on: c.st.exwr === true || c.hasExWR }) },
      { id: 'almost_wr', group: 'special', icon: ICONS.heart, glow: false,
        ru: ['Ты всё равно был невероятен', 'Отстать от мирового рекорда на 2% и меньше'], en: ['Still Incredible', 'Finish within 2% of the World Record'],
        check: (c) => ({ on: c.within2pct }) },
      { id: 'almost_min', group: 'special', icon: ICONS.clock, glow: false,
        ru: ['Почти', 'Поставить рекорд ровно XX:00.000'], en: ['So Close', 'Set a record at exactly XX:00.000'],
        check: (c) => ({ on: c.exactMinute }) },
      { id: 'mario', group: 'special', icon: ICONS.bolt, glow: true,
        ru: ['Мы в Марио?', 'Обогнать мировой рекорд на 10 миллисекунд и меньше'], en: ['Are We in Mario?', 'Beat a World Record by 10 milliseconds or less'],
        check: (c) => ({ on: c.st.mario === true }) },
      { id: 'duelist', group: 'special', icon: ICONS.sword, glow: false,
        ru: ['Дуэлянт', '3 раза побить мировой рекорд одного и того же игрока'], en: ['Duelist', 'Beat the same player\'s World Record 3 times'],
        check: (c) => ({ on: (c.st.duels || 0) >= 3, cur: c.st.duels || 0, max: 3 }) },
      { id: 'era', group: 'special', icon: ICONS.crown, glow: true,
        ru: ['Эра', 'Иметь 10 мировых рекордов одновременно'], en: ['Era', 'Hold 10 World Records simultaneously'],
        check: (c) => ({ on: (c.st.era || 0) >= 10, cur: c.st.era || 0, max: 10 }) },
      { id: 'wr_3y', group: 'special', icon: ICONS.crown, glow: true, softGlow: true,
        ru: ['Непобедимый', 'Держать мировой рекорд более 3 лет'], en: ['Invincible', 'Hold a World Record for over 3 years'],
        check: (c) => ({ on: c.st.wr3y === true }) },
      { id: 'christmas', group: 'special', icon: ICONS.gift, glow: false,
        ru: ['Merry Christmas!', 'Совершить забег 31 декабря или 1 января'], en: ['Merry Christmas!', 'Complete a run on Dec 31 or Jan 1'],
        check: (c) => ({ on: c.christmas }) },
      { id: 'aug28', group: 'special', icon: ICONS.calendar, glow: false,
        ru: ['Больше, чем просто дата', 'Совершить забег 28 августа'], en: ['More Than Just a Date', 'Complete a run on August 28'],
        check: (c) => ({ on: c.aug28 }) },
      { id: 'judge', group: 'special', icon: ICONS.gavel, glow: true,
        ru: ['Судья', 'Проверить 20 и более забегов на speedrun.com'], en: ['Judge', 'Verify 20 or more runs on speedrun.com'],
        check: (c) => ({ on: (c.st.verifier || 0) >= 20, cur: c.st.verifier || 0, max: 20 }) },
      { id: 'tourist', group: 'special', icon: ICONS.tourist, glow: false,
        ru: ['Турист', 'Пройти 3+ категории, не попав в топ-15 ни в одной'], en: ['Tourist', 'Finish 3+ categories without placing Top 15 in any'],
        check: (c) => ({ on: c.tourist }) },
      { id: 'second_all', group: 'special', icon: ICONS.medal, glow: true,
        ru: ['Непобеждающий', 'Занять второе место во всех пройденных категориях'], en: ['Undefeated', 'Place 2nd in every completed category'],
        check: (c) => ({ on: c.secondAll }) },
      { id: 'elusive', group: 'special', icon: ICONS.bolt, glow: true,
        ru: ['Неуловимый', '10 забегов в The Kitchen быстрее 7:00 (все 10)'], en: ['Elusive', '10 runs in The Kitchen under 7:00 (all 10)'],
        check: (c) => ({ on: (c.st.kitchen7 || 0) >= 10, cur: c.st.kitchen7 || 0, max: 10 }) },

      { id: 'first_run', group: 'runs', icon: ICONS.flag, glow: false,
        ru: ['Начало', 'Завершить свой первый забег'], en: ['The Beginning', 'Complete your first run'],
        check: (c) => ({ on: c.totalRuns >= 1, cur: c.totalRuns, max: 1 }) },
      { id: 'runs5', group: 'runs', icon: ICONS.flag, glow: false,
        ru: ['Претендент', 'Завершить 5 забегов'], en: ['Contender', 'Complete 5 runs'],
        check: (c) => ({ on: c.totalRuns >= 5, cur: c.totalRuns, max: 5 }) },
      { id: 'runs10', group: 'runs', icon: ICONS.medal, glow: false,
        ru: ['Любитель', 'Завершить 10 забегов'], en: ['Amateur', 'Complete 10 runs'],
        check: (c) => ({ on: c.totalRuns >= 10, cur: c.totalRuns, max: 10 }) },
      { id: 'runs20', group: 'runs', icon: ICONS.star, glow: false,
        ru: ['Легенда', 'Завершить 20 забегов'], en: ['Legend', 'Complete 20 runs'],
        check: (c) => ({ on: c.totalRuns >= 20, cur: c.totalRuns, max: 20 }) },
      { id: 'runs50', group: 'runs', icon: ICONS.moon, glow: true,
        ru: ['Поглощённый тьмой', 'Завершить 50 забегов'], en: ['Consumed by Darkness', 'Complete 50 runs'],
        check: (c) => ({ on: c.totalRuns >= 50, cur: c.totalRuns, max: 50 }) },
      { id: 'runs100', group: 'runs', icon: ICONS.maw, glow: true,
        ru: ['Хозяин чрева', 'Завершить 100 забегов'], en: ['Master of the Maw', 'Complete 100 runs'],
        check: (c) => ({ on: c.totalRuns >= 100, cur: c.totalRuns, max: 100 }) },
      { id: 'prisoner', group: 'runs', icon: ICONS.prison, glow: false,
        ru: ['Узник', 'Завершить 10 забегов на The Prison'], en: ['Prisoner', 'Complete 10 runs in The Prison'],
        check: (c) => ({ on: (c.counts['il:The Prison'] || 0) >= 10, cur: c.counts['il:The Prison'] || 0, max: 10 }) },
      { id: 'hands', group: 'runs', icon: ICONS.hand, glow: false,
        ru: ['Коллекционер рук', 'Завершить более 10 забегов на The Lair'], en: ['Hand Collector', 'Complete over 10 runs in The Lair'],
        check: (c) => ({ on: (c.counts['il:The Lair'] || 0) >= 11, cur: c.counts['il:The Lair'] || 0, max: 11 }) },
      { id: 'chef', group: 'runs', icon: ICONS.chef, glow: false,
        ru: ['Третий повар', 'Завершить 10 забегов на The Kitchen'], en: ['Third Chef', 'Complete 10 runs in The Kitchen'],
        check: (c) => ({ on: (c.counts['il:The Kitchen'] || 0) >= 10, cur: c.counts['il:The Kitchen'] || 0, max: 10 }) },
      { id: 'collector', group: 'runs', icon: ICONS.statue, glow: false,
        ru: ['Коллекционер', 'Завершить 5 забегов в 100%'], en: ['Collector', 'Complete 5 runs in 100%'],
        check: (c) => ({ on: (c.counts.hundred || 0) >= 5, cur: c.counts.hundred || 0, max: 5 }) },
      { id: 'careful', group: 'runs', icon: ICONS.shield, glow: false,
        ru: ['Аккуратный', 'Завершить 5 забегов в Any% Restricted'], en: ['Careful', 'Complete 5 runs in Any% Restricted'],
        check: (c) => ({ on: (c.counts.restricted || 0) >= 5, cur: c.counts.restricted || 0, max: 5 }) },
      { id: 'cartographer', group: 'runs', icon: ICONS.map, glow: false,
        ru: ['Картограф', 'Пробежать 10 разных категорий'], en: ['Cartographer', 'Run 10 different categories'],
        check: (c) => ({ on: c.catCount >= 10, cur: c.catCount, max: 10 }) },
      { id: 'hermit', group: 'runs', icon: ICONS.hermit, glow: true,
        ru: ['Отшельник', 'Более 50 забегов в одной категории'], en: ['Hermit', 'Over 50 runs in a single category'],
        check: (c) => ({ on: c.maxCatRuns > 50, cur: c.maxCatRuns, max: 51 }) },
      { id: 'march', group: 'runs', icon: ICONS.run, glow: false,
        ru: ['Марш-бросок', 'Завершить 5 забегов за один день'], en: ['Forced March', 'Complete 5 runs in a single day'],
        check: (c) => ({ on: (c.st.day5 || 0) >= 5, cur: c.st.day5 || 0, max: 5 }) },
    ];
  }

  const CATALOG = buildCatalog();

  function fmtPts(n) { return Number.isInteger(n) ? String(n) : Number(n).toFixed(1); }
  function fmtTime(s) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    const sec = Math.floor(s - h * 3600 - m * 60);
    const ms = String(Math.round((s % 1) * 1000)).padStart(3, '0');
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(sec).padStart(2, '0') + '.' + ms;
  }
  function fmtShort(s) { return fmtTime(s).slice(0, -4); }
  function fmtDelta(sec) {
    if (sec < 60) return `−${sec.toFixed(2)}s`;
    const m = Math.floor(sec / 60);
    return `−${m}:${String((sec % 60).toFixed(1)).padStart(4, '0')}`;
  }
  function fmtDate(iso) {
    const [y, m, d] = String(iso).slice(0, 10).split('-');
    return lang() === 'en' ? `${m}/${d}/${y}` : `${d}.${m}.${y}`;
  }

  function buildContext(p) {
    const sid = window.LNProfileHistory && window.LNProfileHistory.resolveSid ? window.LNProfileHistory.resolveSid(p) : null;
    const rows = (window.WORLD_DATA || []).slice().sort((a, b) => b.points - a.points);
    const worldRow = rows.find(r => (sid && r.sid === sid) || r.name.toLowerCase() === String(p.src_name || '').toLowerCase()) || null;
    const place = worldRow ? 1 + rows.filter(r => r.points > worldRow.points).length : 9999;
    const hist = (sid && window.HISTORY_DATA && window.HISTORY_DATA[sid]) || {};
    const counts = (sid && window.HISTORY_COUNTS && window.HISTORY_COUNTS[sid]) || {};
    const allRuns = Object.values(hist).flat();
    const anyChain = hist.any || [];
    const bestAny = anyChain.length ? anyChain[anyChain.length - 1].t : null;

    let hasExWR = false, within2pct = false;
    if (worldRow && worldRow.det) {
      Object.entries(worldRow.det).forEach(([cat, arr]) => {
        const myBest = Math.min(...arr.map(d => Number(d.t) || Infinity));
        let globalBest = Infinity;
        rows.forEach(r => (r.det && r.det[cat] || []).forEach(d => { const t = Number(d.t); if (t > 0 && t < globalBest) globalBest = t; }));
        if (arr.some(d => d.wr || false) && myBest > globalBest + 0.001) hasExWR = true;
        if (myBest > globalBest + 0.001 && myBest <= globalBest * 1.02) within2pct = true;
      });
    }
    if (!hasExWR) {
      hasExWR = Object.entries(hist).some(([cat, chain]) => chain.some(pt => pt.wr) && !(worldRow && rows[0] && String(worldRow.name) === String(rows[0].name)));
    }

    return {
      p, worldRow, place, hist, counts,
      st: (sid && window.HISTORY_STATS && window.HISTORY_STATS[sid]) || {},
      totalRuns: Object.values(counts).reduce((s, v) => s + v, 0),
      catCount: Object.values(counts).filter(v => v > 0).length,
      maxCatRuns: Math.max(0, ...Object.values(counts)),
      socials: p.socials && typeof p.socials === 'object' ? Object.values(p.socials).filter(v => typeof v === 'string' && v.trim()).length : 0,
      bestAny,
      anyNote: bestAny != null ? fmtShort(bestAny) : '—',
      hasWR: allRuns.some(pt => pt.wr),
      hasExWR,
      within2pct,
      bigFluke: Object.values(hist).some(chain => chain.some((pt, i) => i > 0 && chain[i - 1].t - pt.t > 120)),
      exactMinute: allRuns.some(pt => Math.abs(pt.t - Math.round(pt.t)) < 0.005 && Math.round(pt.t) % 60 === 0),
      christmas: allRuns.some(pt => /-(12-31|01-01)$/.test(pt.d)),
      aug28: /-08-28$/.test(String(allRuns.map(pt => pt.d).join(' '))),
      tourist: worldRow && worldRow.det && Object.keys(worldRow.det).length >= 3 && Object.values(worldRow.det).flat().every(d => d.p > 15),
      secondAll: worldRow && worldRow.det && Object.keys(worldRow.det).length >= 3 && Object.values(worldRow.det).flat().every(d => d.p === 2),
    };
  }

  function evaluated(ctx) {
    return CATALOG.map(a => ({ ...a, ...a.check(ctx) })).sort((a, b) => (a.group === b.group ? 0 : a.group === 'special' ? -1 : 1));
  }

  function renderRank(slot, p) {
    const rows = (window.WORLD_DATA || []).slice().sort((a, b) => b.points - a.points);
    const sid = window.LNProfileHistory && window.LNProfileHistory.resolveSid ? window.LNProfileHistory.resolveSid(p) : null;
    const idx = rows.findIndex(r => (sid && r.sid === sid) || r.name.toLowerCase() === String(p.src_name || '').toLowerCase());
    if (idx < 0) { slot.innerHTML = ''; return; }
    const meRow = rows[idx];
    const place = 1 + rows.filter(r => r.points > meRow.points).length;
    const nextRow = place > 1 ? rows[place - 2] : null;

    let goalText, pct;
    if (!nextRow) {
      goalText = tr('leader');
      pct = 100;
    } else {
      const gap = Math.round((nextRow.points - meRow.points) * 10) / 10;
      goalText = tr('toNext').replace('{rank}', place - 1).replace('{name}', nextRow.name).replace('{pts}', fmtPts(gap));
      pct = Math.max(3, Math.min(99, (meRow.points / nextRow.points) * 100));
    }

    slot.innerHTML = `
      <div class="pfe-head"><h3>${esc(tr('rankTitle'))}</h3><span>${esc(tr('world'))}</span></div>
      <div class="pfe-rank-main"><b>#${place}</b><span>${esc(fmtPts(meRow.points))} ${esc(tr('pts'))}</span></div>
      <p class="pfe-goal">${esc(goalText)}</p>
      <div class="pfe-bar"><div class="pfe-bar-fill" style="width:${pct.toFixed(1)}%"></div></div>`;
  }

  function achTile(a, showProgress) {
    const l = lang();
    const [title, desc] = a[l] || a.ru;
    const prog = showProgress && !a.on
      ? `<small>${esc(desc)}</small><small class="pfe-prog">${esc(a.note || `${Math.min(a.cur || 0, a.max || 1)} / ${a.max || 1}`)}</small>`
      : `<small>${esc(desc)}</small>`;
    return `<div class="pfe-ach${a.on ? ' on' : ''}${a.glow && a.on ? ' glow' : ''}${a.softGlow && a.on ? ' soft-glow' : ''}">
      <span class="pfe-ach-ico">${a.icon}</span>
      <span class="pfe-ach-txt"><b>${esc(title)}</b>${prog}</span>
    </div>`;
  }

  function renderAchievements(slot, p) {
    const list = evaluated(buildContext(p));
    const earned = list.filter(a => a.on);
    slot.innerHTML = `
      <div class="pfe-head">
        <h3>${esc(tr('achTitle'))}</h3>
        <div class="pfe-head-right">
          <span>${esc(tr('earned').replace('{n}', earned.length).replace('{total}', list.length))}</span>
          <button type="button" class="pfe-all-btn" aria-label="${esc(tr('showAll'))}" title="${esc(tr('showAll'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button>
        </div>
      </div>
      ${earned.length ? `<div class="pfe-ach-grid">${earned.map(a => achTile(a, false)).join('')}</div>` : `<p class="pfe-empty">${esc(tr('locked'))}</p>`}`;

    slot.querySelector('.pfe-all-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openAchievementsModal(p);
    });
  }

  function openAchievementsModal(p) {
    let modal = document.getElementById('pfe-ach-modal');
    if (!modal) {
      modal = document.createElement('dialog');
      modal.id = 'pfe-ach-modal';
      modal.className = 'pfe-ach-modal';
      document.body.append(modal);
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    }
    const list = evaluated(buildContext(p));
    const earned = list.filter(a => a.on).length;
    const section = (grp, title) => {
      const items = list.filter(a => a.group === grp);
      if (!items.length) return '';
      return `<section class="pfe-ach-section">
        <h4 class="pfe-ach-grp">${esc(title)}</h4>
        <div class="pfe-ach-grid modal">${items.map(a => achTile(a, true)).join('')}</div>
      </section>`;
    };
    modal.innerHTML = `
      <div class="pfe-ach-modal-head">
        <h3>${esc(tr('showAll'))}</h3>
        <span>${esc(tr('earned').replace('{n}', earned).replace('{total}', list.length))}</span>
        <button type="button" class="pfe-ach-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="pfe-ach-modal-body">
        ${section('special', tr('special'))}
        ${section('runs', tr('runs'))}
      </div>`;
    modal.querySelector('.pfe-ach-close').addEventListener('click', () => modal.close());
    modal.showModal();
    const body = modal.querySelector('.pfe-ach-modal-body');
    if (body) body.scrollTop = 0;
  }

  function renderRecent(slot, p) {
    const sid = window.LNProfileHistory && window.LNProfileHistory.resolveSid ? window.LNProfileHistory.resolveSid(p) : null;
    const hist = (sid && window.HISTORY_DATA && window.HISTORY_DATA[sid]) || {};
    const catLabel = window.LNProfileHistory ? window.LNProfileHistory.catLabel : (k) => k;
    const items = [];
    Object.entries(hist).forEach(([cat, chain]) => {
      chain.forEach((pt, i) => items.push({ cat, pt, delta: i > 0 ? chain[i - 1].t - pt.t : null, ts: Date.parse(pt.d) || 0 }));
    });
    items.sort((a, b) => b.ts - a.ts);
    const top = items.slice(0, 5);
    slot.innerHTML = `
      <div class="pfe-head"><h3>${esc(tr('recentTitle'))}</h3><span>${items.length ? esc(fmtDate(items[0].pt.d)) : ''}</span></div>
      ${top.length ? `<div class="pfe-recent-list">${top.map(({ cat, pt, delta }) => {
        const href = pt.r ? `https://www.speedrun.com/run/${encodeURIComponent(pt.r)}` : '#';
        return `<a class="pfe-recent-row" href="${esc(href)}" target="_blank" rel="noopener">
          <span class="pfe-recent-date">${esc(fmtDate(pt.d))}</span>
          <span class="pfe-recent-cat">${esc(catLabel(cat))}</span>
          <span class="pfe-recent-time">${esc(fmtTime(pt.t))}${pt.wr ? '<i class="pf-hist-wr">WR</i>' : ''}</span>
          <span class="pfe-recent-delta">${delta == null ? '—' : esc(fmtDelta(delta))}</span>
        </a>`;
      }).join('')}</div>` : `<p class="pfe-empty">${esc(tr('noRecent'))}</p>`}`;
  }

  window.LNProfileExtras = { renderRank, renderAchievements, renderRecent };
})();
