(function () {
  const { esc } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');

  const L = {
    ru: {
      rankTitle: 'Позиция в рейтинге',
      world: 'Мировая таблица',
      leader: 'Текущий лидер мирового рейтинга',
      toNext: 'До места #{rank} ({name}) осталось {pts} очков',
      toTop10: 'До топ-10 осталось {pts} очков',
      toTop3: 'До топ-3 осталось {pts} очков',
      ptsOf: '{cur} / {next} очков',
      achTitle: 'Достижения',
      earned: '{n} из {total}',
      recentTitle: 'Последние улучшения',
      noRecent: 'Улучшений пока нет.',
      ach: {
        wr: ['Мировой рекорд', 'Хотя бы один WR за карьеру'],
        top3: ['Топ-3 мира', 'Войти в тройку лучших'],
        top10: ['Топ-10 мира', 'Войти в десятку лучших'],
        sub34: ['Саб-34 в Any%', 'Финишировать Any% быстрее 34:00'],
        versatile: ['Многогранник', 'Забеги в 5 и более категориях'],
        centurion: ['Центурион', '100 и более учтённых забегов'],
        veteran: ['Ветеран', 'Спидранить более года'],
      },
      currentBest: 'Лучший результат: {v}',
    },
    en: {
      rankTitle: 'Leaderboard standing',
      world: 'World leaderboard',
      leader: 'Current world leaderboard leader',
      toNext: '{pts} pts to #{rank} ({name})',
      toTop10: '{pts} pts to Top 10',
      toTop3: '{pts} pts to Top 3',
      ptsOf: '{cur} / {next} pts',
      achTitle: 'Achievements',
      earned: '{n} of {total}',
      recentTitle: 'Recent improvements',
      noRecent: 'No improvements yet.',
      ach: {
        wr: ['World Record', 'Set at least one WR'],
        top3: ['World Top 3', 'Reach the top 3'],
        top10: ['World Top 10', 'Reach the top 10'],
        sub34: ['Sub-34 Any%', 'Finish Any% under 34:00'],
        versatile: ['All-Rounder', 'Runs in 5+ categories'],
        centurion: ['Centurion', '100+ counted runs'],
        veteran: ['Veteran', 'Speedrunning for over a year'],
      },
      currentBest: 'Best: {v}',
    },
  };

  const tr = (k) => (L[lang()] || L.ru)[k];
  const t = (obj) => typeof obj === 'string' ? obj : obj[lang()] || obj.ru;

  const ICONS = {
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7l4.5 4L12 5l4.5 6L21 7l-2 11H5L3 7z"/></svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="14" r="6"/><path d="M8.5 8.5L6 2h5l1 3 1-3h5l-2.5 6.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.1-5.5-2.9-5.5 2.9 1-6.1L3 9.5l6.3-.9z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  };

  function fmtPts(n) {
    return Number.isInteger(n) ? String(n) : Number(n).toFixed(1);
  }

  function fmtTime(s) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    const sec = Math.floor(s - h * 3600 - m * 60);
    const ms = String(Math.round((s % 1) * 1000)).padStart(3, '0');
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(sec).padStart(2, '0') + '.' + ms;
  }

  function fmtDelta(sec) {
    if (sec < 60) return `−${sec.toFixed(2)}s`;
    const m = Math.floor(sec / 60);
    return `−${m}:${String((sec % 60).toFixed(1)).padStart(4, '0')}`;
  }

  function fmtDate(iso) {
    const [y, m, d] = String(iso).slice(0, 10).split('-');
    return lang() === 'en' ? `${m}/${d}/${y}` : `${d}.${m}.${y}`;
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
      <div class="pfe-rank-main"><b>#{place}</b><span>${esc(fmtPts(meRow.points))} ${lang() === 'en' ? 'pts' : 'очков'}</span></div>
      <p class="pfe-goal">${esc(goalText)}</p>
      <div class="pfe-bar"><div class="pfe-bar-fill" style="width:${pct.toFixed(1)}%"></div></div>`;
  }

  function collectAchievements(p) {
    const sid = window.LNProfileHistory && window.LNProfileHistory.resolveSid ? window.LNProfileHistory.resolveSid(p) : null;
    const rows = (window.WORLD_DATA || []).slice().sort((a, b) => b.points - a.points);
    const idx = rows.findIndex(r => (sid && r.sid === sid) || r.name.toLowerCase() === String(p.src_name || '').toLowerCase());
    const place = idx >= 0 ? 1 + rows.filter(r => r.points > rows[idx].points).length : 9999;
    const hist = (sid && window.HISTORY_DATA && window.HISTORY_DATA[sid]) || {};
    const counts = (sid && window.HISTORY_COUNTS && window.HISTORY_COUNTS[sid]) || {};

    const anyChain = hist.any || [];
    const bestAny = anyChain.length ? anyChain[anyChain.length - 1].t : null;
    const hasWR = Object.values(hist).some(chain => chain.some(pt => pt.wr));
    const catCount = Object.values(counts).filter(v => v > 0).length;
    const totalRuns = Object.values(counts).reduce((s, v) => s + v, 0);
    const allDates = Object.values(hist).flat().map(pt => Date.parse(pt.d)).filter(Boolean);
    const oldest = allDates.length ? Math.min(...allDates) : null;
    const isVet = oldest ? (Date.now() - oldest) >= 365 * 86400000 : false;

    return [
      { icon: 'crown', key: 'wr', on: hasWR },
      { icon: 'medal', key: 'top3', on: place <= 3, note: place < 9999 ? '#' + place : '' },
      { icon: 'star', key: 'top10', on: place <= 10, note: place < 9999 ? '#' + place : '' },
      { icon: 'bolt', key: 'sub34', on: bestAny != null && bestAny < 2040, note: bestAny != null ? fmtTime(bestAny).slice(0, -4) : '' },
      { icon: 'layers', key: 'versatile', on: catCount >= 5, note: String(catCount) },
      { icon: 'target', key: 'centurion', on: totalRuns >= 100, note: String(totalRuns) },
      { icon: 'calendar', key: 'veteran', on: isVet },
    ];
  }

  function renderAchievements(slot, p) {
    const list = collectAchievements(p);
    const earned = list.filter(a => a.on).length;
    slot.innerHTML = `
      <div class="pfe-head"><h3>${esc(tr('achTitle'))}</h3><span>${esc(tr('earned').replace('{n}', earned).replace('{total}', list.length))}</span></div>
      <div class="pfe-ach-grid">${list.map(a => {
        const [title, desc] = tr('ach')[a.key];
        return `<div class="pfe-ach${a.on ? ' on' : ''}" title="${esc(desc)}">
          <span class="pfe-ach-ico">${ICONS[a.icon]}</span>
          <span class="pfe-ach-txt"><b>${esc(title)}</b><small>${esc(a.on ? desc : (a.note ? tr('currentBest').replace('{v}', a.note) : desc))}</small></span>
        </div>`;
      }).join('')}</div>`;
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
