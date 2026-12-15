(function () {
  const SIZE = 280, CX = 140, CY = 140, R = 104, SW = 34;
  const CIRC = 2 * Math.PI * R;

  // Пастельная палитра строится от цвета акцента профиля: сектора получают
  // спокойные оттенки с большим шагом по тону, чтобы соседние доли различались.
  const HUE_STEPS = [0, 158, 62, 212, 104, 292, 24, 246, 132, 332, 186, 78, 268, 14];
  const TONES = [[46, 76], [40, 74], [50, 78], [44, 75], [38, 72], [44, 80], [56, 78], [42, 75], [36, 74], [46, 80], [40, 82], [44, 71], [40, 77], [52, 82]];

  const L = {
    ru: {
      title: 'Круговая диаграмма забегов',
      cat: 'Категория', runsCol: 'Забеги', share: 'Доля',
      empty: 'У игрока пока нет засчитанных забегов.',
      noData: 'Статистика забегов пока недоступна.',
      loading: 'Загрузка статистики…',
      aria: (runs, cats) => `Распределение забегов по категориям: ${runs}, ${cats}`,
    },
    en: {
      title: 'Runs pie chart',
      cat: 'Category', runsCol: 'Runs', share: 'Share',
      empty: 'This player has no counted runs yet.',
      noData: 'Run stats are unavailable right now.',
      loading: 'Loading stats…',
      aria: (runs, cats) => `Runs by category: ${runs}, ${cats}`,
    },
  };

  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const tr = (k) => (L[lang()] || L.ru)[k];
  const esc = (s) => window.LNShared.esc(s);
  const hist = () => window.LNProfileHistory || {};

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }
  const runsWord = (n) => lang() === 'en'
    ? (n === 1 ? 'run' : 'runs')
    : plural(n, 'забег', 'забега', 'забегов');
  const catsWord = (n) => lang() === 'en'
    ? (n === 1 ? 'category' : 'categories')
    : plural(n, 'категория', 'категории', 'категорий');

  function pctLabel(count, total) {
    const v = Math.round((count / total) * 1000) / 10;
    return (Number.isInteger(v) ? v.toFixed(0) : v.toFixed(1)) + '%';
  }

  function hueOf(color) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(color || ''));
    if (!m) return 45;
    const n = parseInt(m[1], 16);
    const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    if (d < 0.0001) return 45;
    let h;
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    return h < 0 ? h + 360 : h;
  }

  function palette(accent, n) {
    const base = hueOf(accent);
    return Array.from({ length: n }, (_, i) => {
      const cycle = Math.floor(i / HUE_STEPS.length);
      const h = Math.round((base + HUE_STEPS[i % HUE_STEPS.length]) % 360);
      const tone = TONES[i % TONES.length];
      const s = Math.max(22, tone[0] - cycle * 5);
      const l = Math.min(88, tone[1] + cycle * 4);
      return `hsl(${h}, ${s}%, ${l}%)`;
    });
  }

  // Счётчики уже посчитаны в снапшоте (update_lb.py) по всем забегам игрока.
  // Здесь остаётся только отсортировать категории и посчитать доли.
  function resolveEntries(counts) {
    if (!counts) return [];
    const keys = Object.keys(counts).filter((k) => Number(counts[k]) > 0);
    if (!keys.length) return [];
    const ordered = hist().sortCats ? hist().sortCats(keys) : keys.slice();
    const rank = {};
    ordered.forEach((k, i) => { rank[k] = i; });
    return keys
      .map((k) => ({ key: k, count: Number(counts[k]), label: hist().catLabel ? hist().catLabel(k) : k }))
      .sort((a, b) => b.count - a.count || rank[a.key] - rank[b.key]);
  }

  function head(total, cats) {
    const scope = total
      ? `<span class="pf-pie-scope">${esc(total + ' ' + runsWord(total) + ' · ' + cats + ' ' + catsWord(cats))}</span>`
      : '';
    return `<div class="pf-pie-head">${scope}<h3 class="pf-pie-title">${esc(tr('title'))}</h3></div>`;
  }

  function stateView(message, loading) {
    return `<div class="pf-pie-state">${loading ? '<span class="pf-pie-spinner" aria-hidden="true"></span>' : ''}<span>${esc(message)}</span></div>`;
  }

  function donut(items, colors, total) {
    const single = items.length === 1;
    let acc = 0;
    const segs = items.map((it, i) => {
      const len = (it.count / total) * CIRC;
      const gap = single ? 0 : Math.min(2.6, len * 0.3);
      const dash = Math.max(0.6, len - gap);
      const start = acc;
      acc += len;
      return `<circle class="pf-pie-seg" data-i="${i}" data-len="${dash.toFixed(2)}" cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${colors[i]}" stroke-width="${SW}" stroke-dasharray="0 ${CIRC.toFixed(2)}" stroke-dashoffset="${(-start).toFixed(2)}" transform="rotate(-90 ${CX} ${CY})"></circle>`;
    }).join('');
    const aria = tr('aria')(total + ' ' + runsWord(total), items.length + ' ' + catsWord(items.length));
    return `<svg class="pf-pie-svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="${esc(aria)}">
      <circle class="pf-pie-track" cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke-width="${SW}"></circle>
      ${segs}
      <text class="pf-pie-total" x="${CX}" y="${CY + 4}" text-anchor="middle">${total}</text>
      <text class="pf-pie-total-l" x="${CX}" y="${CY + 28}" text-anchor="middle">${esc(runsWord(total))}</text>
    </svg>`;
  }

  function legend(items, colors, total) {
    return `<div class="pf-pie-cols"><span>${esc(tr('cat'))}</span><span>${esc(tr('runsCol'))}</span><span>${esc(tr('share'))}</span></div>
      <ul class="pf-pie-list">
        ${items.map((it, i) => `<li class="pf-pie-row" data-i="${i}">
          <span class="pf-pie-name"><i class="pf-pie-dot" style="background:${colors[i]}"></i><span title="${esc(it.label)}">${esc(it.label)}</span></span>
          <span class="pf-pie-num">${it.count}</span>
          <span class="pf-pie-pct">${pctLabel(it.count, total)}</span>
        </li>`).join('')}
      </ul>`;
  }

  let current = null;

  function animate(svg) {
    const segs = Array.from(svg.querySelectorAll('.pf-pie-seg'));
    if (!segs.length) return;
    const done = () => segs.forEach((s) => { s.style.strokeDasharray = `${s.dataset.len} ${CIRC.toFixed(2)}`; });
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { done(); return; }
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

    animate(svg);
  }

  function render(slot, p) {
    const sid = hist().resolveSid ? hist().resolveSid(p) : null;
    const source = window.HISTORY_COUNTS;
    const items = resolveEntries(sid && source ? source[sid] : null);
    if (!items.length) {
      slot.innerHTML = head(0, 0) + stateView(tr('empty'), false);
      slot.classList.add('is-empty');
      return;
    }
    const total = items.reduce((sum, it) => sum + it.count, 0);
    const colors = palette(p && p.accent, items.length);
    slot.innerHTML = head(total, items.length) + `<div class="pf-pie-body">
      <div class="pf-pie-chart-col"><div class="pf-pie-chart-wrap">
        ${donut(items, colors, total)}
        <div class="pf-pie-tip" role="tooltip" aria-hidden="true"></div>
      </div></div>
      <div class="pf-pie-legend">${legend(items, colors, total)}</div>
    </div>`;
    slot.classList.remove('is-empty');
    bind(slot, items, total);
  }

  function mount(slot, p) {
    if (!slot) return;
    if (!window.HISTORY_COUNTS) {
      // Снапшот статистики ещё грузится (или недоступен) — не рисуем пустую диаграмму.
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
    render(slot, p);
  }

  document.addEventListener('click', () => { if (current) current.clear(); });

  window.LNProfilePie = { mount };
})();

