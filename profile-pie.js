(function () {
  const SIZE = 280, CX = 140, CY = 140, R = 104, SW = 34;
  const CIRC = 2 * Math.PI * R;

  const CAT_COLORS = {
    any: '#f2c230',
    restricted: '#e88b3a',
    dlc_any: '#e05d5d',
    hundred: '#5fd3a5',
    nomes: '#8fd14f',
    rope: '#b48bf2',
    'il:The Prison': '#6ea8fe',
    'il:The Lair': '#56c2d6',
    'il:The Kitchen': '#f28cb6',
    'il:The Guest Hall': '#c792ea',
    "il:The Lady's Quarters": '#f0e6a8',
    'dlc_il:The Depths': '#4f9cf9',
    'dlc_il:The Hideaway': '#7ee2a8',
    'dlc_il:The Residence': '#d4a5ff',
  };
  const VALUE_ORDER = [
    'any', 'restricted', 'dlc_any', 'hundred', 'nomes',
    'il:The Prison', 'il:The Lair', 'il:The Kitchen', 'il:The Guest Hall', "il:The Lady's Quarters",
    'dlc_il:The Depths', 'dlc_il:The Hideaway', 'dlc_il:The Residence',
    'rope',
  ];
  const colorOf = (key) => CAT_COLORS[key] || '#94a3b8';
  const isIL = (key) => key.startsWith('il:') || key.startsWith('dlc_il:');

  const L = {
    ru: {
      title: 'Круговая диаграмма забегов',
      all: 'All', full: 'Full Game', il: 'ILs',
      cat: 'Категория', runsCol: 'Забеги', share: 'Доля',
      empty: 'У игрока пока нет засчитанных забегов.',
      emptyFilter: 'В этой группе пока нет забегов.',
      noData: 'Статистика забегов пока недоступна.',
      loading: 'Загрузка статистики…',
      aria: (runs, cats) => `Распределение забегов по категориям: ${runs}, ${cats}`,
    },
    en: {
      title: 'Runs pie chart',
      all: 'All', full: 'Full Game', il: 'ILs',
      cat: 'Category', runsCol: 'Runs', share: 'Share',
      empty: 'This player has no counted runs yet.',
      emptyFilter: 'No runs in this group yet.',
      noData: 'Run stats are unavailable right now.',
      loading: 'Loading stats…',
      aria: (runs, cats) => `Runs by category: ${runs}, ${cats}`,
    },
  };

  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const tr = (k) => (L[lang()] || L.ru)[k];
  const esc = (s) => window.LNShared.esc(s);
  const hist = () => window.LNProfileHistory || {};
  const filterBySlot = new WeakMap();

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }
  const runsWord = (n) => lang() === 'en' ? (n === 1 ? 'run' : 'runs') : plural(n, 'забег', 'забега', 'забегов');
  const catsWord = (n) => lang() === 'en' ? (n === 1 ? 'category' : 'categories') : plural(n, 'категория', 'категории', 'категорий');

  function pctLabel(count, total) {
    const v = Math.round((count / total) * 1000) / 10;
    return (Number.isInteger(v) ? v.toFixed(0) : v.toFixed(1)) + '%';
  }

  function resolveEntries(counts, filter) {
    if (!counts) return [];
    return Object.keys(counts)
      .filter((k) => Number(counts[k]) > 0)
      .filter((k) => filter === 'all' || (filter === 'il' ? isIL(k) : !isIL(k)))
      .map((k) => ({ key: k, count: Number(counts[k]), label: hist().catLabel ? hist().catLabel(k) : k, color: colorOf(k) }))
      .sort((a, b) => {
        const ia = VALUE_ORDER.indexOf(a.key), ib = VALUE_ORDER.indexOf(b.key);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib) || b.count - a.count;
      });
  }

  function head(total, cats, tabs = '') {
    const scope = total ? `<span class="pf-pie-scope">${esc(total + ' ' + runsWord(total) + ' · ' + cats + ' ' + catsWord(cats))}</span>` : '';
    return `<div class="pf-pie-head">${tabs}<h3 class="pf-pie-title">${esc(tr('title'))}</h3>${scope}</div>`;
  }

  function stateView(message, loading) {
    return `<div class="pf-pie-state">${loading ? '<span class="pf-pie-spinner" aria-hidden="true"></span>' : ''}<span>${esc(message)}</span></div>`;
  }

  function donut(items, total) {
    const single = items.length === 1;
    let acc = 0;
    const segs = items.map((it, i) => {
      const len = (it.count / total) * CIRC;
      const gap = single ? 0 : Math.min(2.6, len * 0.3);
      const dash = Math.max(0.6, len - gap);
      const start = acc;
      acc += len;
      return `<circle class="pf-pie-seg" data-i="${i}" data-len="${dash.toFixed(2)}" cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${it.color}" stroke-width="${SW}" stroke-dasharray="${dash.toFixed(2)} ${CIRC.toFixed(2)}" stroke-dashoffset="${(-start).toFixed(2)}" transform="rotate(-90 ${CX} ${CY})"></circle>`;
    }).join('');
    const aria = tr('aria')(total + ' ' + runsWord(total), items.length + ' ' + catsWord(items.length));
    return `<svg class="pf-pie-svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="${esc(aria)}">
      <circle class="pf-pie-track" cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke-width="${SW}"></circle>
      ${segs}
      <text class="pf-pie-total" x="${CX}" y="${CY + 4}" text-anchor="middle">${total}</text>
      <text class="pf-pie-total-l" x="${CX}" y="${CY + 28}" text-anchor="middle">${esc(runsWord(total))}</text>
    </svg>`;
  }

  function legend(items, total) {
    return `<div class="pf-pie-cols"><span>${esc(tr('cat'))}</span><span>${esc(tr('runsCol'))}</span><span>${esc(tr('share'))}</span></div>
      <ul class="pf-pie-list">
        ${items.map((it, i) => `<li class="pf-pie-row" data-i="${i}">
          <span class="pf-pie-name"><i class="pf-pie-dot" style="background:${it.color}"></i><span title="${esc(it.label)}">${esc(it.label)}</span></span>
          <span class="pf-pie-num">${it.count}</span>
          <span class="pf-pie-pct">${pctLabel(it.count, total)}</span>
        </li>`).join('')}
      </ul>`;
  }

  let current = null;

  function animate(svg) {
    const segs = Array.from(svg.querySelectorAll('.pf-pie-seg'));
    if (!segs.length) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    segs.forEach((s) => { s.style.strokeDasharray = `0 ${CIRC.toFixed(2)}`; });
    const dur = 760, t0 = performance.now();
    const tick = (now) => {
      if (!svg.isConnected) return;
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      segs.forEach((s) => { s.style.strokeDasharray = `${(Number(s.dataset.len) * e).toFixed(2)} ${CIRC.toFixed(2)}`; });
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function bind(slot, items, total) {
    const wrap = slot.querySelector('.pf-pie-chart-wrap');
    const svg = slot.querySelector('.pf-pie-svg');
    const tip = slot.querySelector('.pf-pie-tip');
    const segs = Array.from(slot.querySelectorAll('.pf-pie-seg'));
    const rows = Array.from(slot.querySelectorAll('.pf-pie-row'));
    let pinned = -1;

    const setActive = (i) => {
      svg.classList.toggle('has-active', i != null);
      segs.forEach((s, si) => s.classList.toggle('is-active', si === i));
      rows.forEach((r, ri) => r.classList.toggle('is-active', ri === i));
    };
    const hideTip = () => { tip.classList.remove('show'); tip.setAttribute('aria-hidden', 'true'); };
    const showTip = (i, ev) => {
      const it = items[i];
      tip.innerHTML = `<b>${esc(it.label)}</b><span>${it.count} ${esc(runsWord(it.count))} · ${pctLabel(it.count, total)}</span>`;
      tip.classList.add('show');
      tip.setAttribute('aria-hidden', 'false');
      const wr = wrap.getBoundingClientRect();
      let x, y;
      if (ev && ev.clientX) { x = ev.clientX - wr.left; y = ev.clientY - wr.top; }
      else {
        const sr = segs[i].getBoundingClientRect();
        x = sr.left + sr.width / 2 - wr.left;
        y = sr.top + sr.height / 2 - wr.top;
      }
      const tw = tip.offsetWidth, th = tip.offsetHeight;
      const left = Math.min(Math.max(6, x - tw / 2), Math.max(6, wr.width - tw - 6));
      let top = y - th - 14;
      if (top < 6) top = Math.min(wr.height - th - 6, y + 22);
      tip.style.left = Math.round(left) + 'px';
      tip.style.top = Math.round(top) + 'px';
    };
    const activate = (i, ev) => { setActive(i); showTip(i, ev); };
    const clear = () => { pinned = -1; setActive(null); hideTip(); };
    current = { clear };

    segs.forEach((s, i) => {
      s.addEventListener('mouseenter', (e) => { if (pinned < 0) activate(i, e); });
      s.addEventListener('mousemove', (e) => { if (pinned < 0) showTip(i, e); });
      s.addEventListener('mouseleave', () => { if (pinned < 0) { setActive(null); hideTip(); } });
      s.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pinned === i) { clear(); return; }
        pinned = i; activate(i, e);
      });
    });
    rows.forEach((r, i) => {
      r.addEventListener('mouseenter', () => { if (pinned < 0) setActive(i); });
      r.addEventListener('mouseleave', () => { if (pinned < 0) setActive(null); });
      r.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pinned === i) { clear(); return; }
        pinned = i; activate(i, null);
      });
    });
  }

  function render(slot, p, animateIn = true) {
    const filter = filterBySlot.get(slot) || 'all';
    const sid = hist().resolveSid ? hist().resolveSid(p) : null;
    const source = window.HISTORY_COUNTS;
    const allItems = resolveEntries(sid && source ? source[sid] : null, 'all');
    const items = resolveEntries(sid && source ? source[sid] : null, filter);
    const tabs = `<div class="pf-pie-filters" role="tablist">${['all', 'full', 'il'].map(f => `<button type="button" role="tab" class="pf-pie-filter${filter === f ? ' active' : ''}" data-filter="${f}" aria-selected="${filter === f}">${esc(tr(f))}</button>`).join('')}</div>`;

    if (!allItems.length) {
      slot.innerHTML = head(0, 0, tabs) + stateView(tr('empty'), false);
      slot.classList.add('is-empty');
      return;
    }
    slot.classList.remove('is-empty');
    const total = items.reduce((sum, it) => sum + it.count, 0);
    slot.innerHTML = head(total, items.length, tabs) + (items.length ? `<div class="pf-pie-body">
      <div class="pf-pie-chart-col"><div class="pf-pie-chart-wrap">
        ${donut(items, total)}
        <div class="pf-pie-tip" role="tooltip" aria-hidden="true"></div>
      </div></div>
      <div class="pf-pie-legend">${legend(items, total)}</div>
    </div>` : stateView(tr('emptyFilter'), false));

    slot.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
      filterBySlot.set(slot, b.dataset.filter);
      if (current) current.clear();
      render(slot, p, false);
    }));
    if (items.length) {
      bind(slot, items, total);
      if (animateIn) animate(slot.querySelector('.pf-pie-svg'));
    }
  }

  function mount(slot, p) {
    if (!slot) return;
    if (!window.HISTORY_COUNTS) {
      if (slot.__pfPieWait == null) slot.__pfPieWait = 0;
      if (slot.__pfPieWait < 8) {
        slot.innerHTML = head(0, 0) + stateView(tr('loading'), true);
        slot.__pfPieWait += 1;
        setTimeout(() => { if (slot.isConnected) mount(slot, p); }, 400);
        return;
      }
      slot.innerHTML = head(0, 0) + stateView(tr('noData'), false);
      slot.classList.add('is-empty');
      return;
    }
    render(slot, p, true);
  }

  document.addEventListener('click', () => { if (current) current.clear(); });

  window.LNProfilePie = { mount };
})();
