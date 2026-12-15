(function () {
  const L = {
    ru: { title: 'Прогресс рекордов', hint: 'Наведи на точку или нажми, чтобы открыть забег', first: 'Первый рекорд', wr: 'Мировой рекорд на тот момент' },
    en: { title: 'Record progression', hint: 'Hover a point or click to open the run', first: 'First record', wr: 'World record at the time' },
  };
  const CAT_ORDER = ['any', 'restricted', 'dlc_any', 'nomes', 'hundred', 'rope'];
  const IL_ORDER = ['The Prison', 'The Lair', 'The Kitchen', 'The Guest Hall', "The Lady's Quarters"];
  const SHORT = { any: 'Any%', restricted: 'Restricted', dlc_any: 'DLC Any%', nomes: 'Nomes', hundred: '100%', rope: 'Rope%' };
  const TICK_STEPS = [1, 2, 5, 10, 15, 20, 30, 60, 90, 120, 180, 300, 600, 900, 1800, 3600];

  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const tr = (k) => (L[lang()] || L.ru)[k];
  const esc = (s) => window.LNShared.esc(s);
  const selectedCatByPlayer = {};

  function catLabel(key) {
    if (SHORT[key]) return SHORT[key];
    const [type, lvl] = key.split(':');
    return (type === 'dlc_il' ? 'DLC · ' : '') + (lvl || type);
  }

  function sortCats(keys) {
    return keys.slice().sort((a, b) => {
      const rank = (k) => {
        const ci = CAT_ORDER.indexOf(k);
        if (ci !== -1) return ci;
        const [type, lvl] = k.split(':');
        const li = IL_ORDER.indexOf(lvl);
        return 100 + (type === 'dlc_il' ? 50 : 0) + (li === -1 ? 40 : li);
      };
      return rank(a) - rank(b);
    });
  }

  function fmtTime(s, ms = true) {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s - h * 3600 - m * 60;
    const whole = Math.floor(sec);
    const frac = Math.round((sec - whole) * 1000);
    const base = (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(whole).padStart(2, '0');
    return ms ? base + '.' + String(frac).padStart(3, '0') : base;
  }

  function fmtAxisTime(s, fine = false) {
    const m = Math.floor(s / 60);
    const sec = s - m * 60;
    if (fine && Math.abs(sec - Math.round(sec)) > 0.01) return m + ':' + sec.toFixed(1).padStart(4, '0');
    return m + ':' + String(Math.round(sec)).padStart(2, '0');
  }

  function fmtDate(iso) {
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
  }

  function fmtDelta(sec) {
    if (sec < 60) return `−${sec.toFixed(2)}s`;
    const m = Math.floor(sec / 60);
    return `−${m}:${String((sec % 60).toFixed(1)).padStart(4, '0')}`;
  }

  const FINE_RULES = { any: { below: 2040, step: 30 }, rope: { below: 175, step: 0.5 } };

  function axisBounds(minV, maxV, catKey) {
    if (maxV - minV < 2) { maxV += 1; minV = Math.max(0, minV - 1); }
    const span = maxV - minV;
    const target = span / 7;
    const step = TICK_STEPS.find(s => s >= target) || Math.ceil(target / 3600) * 3600;
    const rule = FINE_RULES[catKey];
    if (rule && minV < rule.below) {
      const lo = Math.max(0, Math.floor(minV / rule.step) * rule.step);
      if (maxV <= rule.below) return { lo, hi: rule.below, step: rule.step, fineStep: rule.step };
      const hi = Math.ceil(maxV / step) * step;
      return { lo, hi, step, fineBelow: rule.below, fineStep: rule.step };
    }
    return { lo: Math.max(0, Math.floor(minV / step) * step), hi: Math.ceil(maxV / step) * step, step };
  }

  function buildChart(chain, catKey) {
    const W = 680, H = 300, padL = 58, padR = 20, padT = 16, padB = 36;
    const iw = W - padL - padR, ih = H - padT - padB;
    const times = chain.map(p => p.t);
    const { lo, hi, step, fineBelow, fineStep } = axisBounds(Math.min(...times), Math.max(...times), catKey);
    const n = chain.length;
    const xOf = (i) => (n === 1 ? padL + iw / 2 : padL + (i / (n - 1)) * iw);
    const yOf = (t) => padT + ((t - lo) / (hi - lo)) * ih;

    let gridHtml = '';
    const ticks = [];
    if (fineBelow != null) {
      for (let v = lo; v < fineBelow - 0.001; v += fineStep) ticks.push({ v, fine: true });
      for (let v = Math.max(fineBelow, Math.ceil(fineBelow / step) * step); v <= hi + 0.001; v += step) ticks.push({ v, fine: false });
    } else {
      for (let v = lo; v <= hi + 0.001; v += step) ticks.push({ v, fine: false });
    }
    const minLabelGap = 20;
    let lastLabelY = Infinity;
    ticks.forEach(({ v, fine }) => {
      const y = yOf(v);
      gridHtml += `<line class="grid-line${fine ? ' fine' : ''}" x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}"/>`;
      if (Math.abs(lastLabelY - y) >= minLabelGap || y >= yOf(hi) - 1) {
        const dec = fineStep && fineStep < 1 ? 1 : 0;
        const label = dec ? fmtAxisTime(v, true) : fmtAxisTime(v);
        gridHtml += `<text class="axis-label" x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${esc(label)}</text>`;
        lastLabelY = y;
      }
    });

    const labelEvery = Math.max(1, Math.ceil(n / 6));
    const labelIdx = [];
    for (let i = 0; i < n; i += labelEvery) labelIdx.push(i);
    if (n > 1 && labelIdx[labelIdx.length - 1] !== n - 1) {
      if (n - 1 - labelIdx[labelIdx.length - 1] < labelEvery) labelIdx.pop();
      labelIdx.push(n - 1);
    }
    labelIdx.forEach(i => {
      const p = chain[i];
      const x = xOf(i);
      const anchor = i === 0 ? 'start' : (i === n - 1 ? 'end' : 'middle');
      gridHtml += `<line class="grid-line" x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${H - padB}"/><text class="axis-label" x="${x.toFixed(1)}" y="${H - 11}" text-anchor="${anchor}">${esc(fmtDate(p.d))}</text>`;
    });

    const pts = chain.map((p, i) => [xOf(i), yOf(p.t)]);
    let line = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      line += ` L ${pts[i][0].toFixed(1)} ${pts[i - 1][1].toFixed(1)} L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
    }
    const baseY = H - padB;
    const area = `${line} L ${pts[pts.length - 1][0].toFixed(1)} ${baseY} L ${pts[0][0].toFixed(1)} ${baseY} Z`;

    const dots = chain.map((p, i) => {
      const delta = i > 0 ? chain[i - 1].t - p.t : null;
      const [x, y] = pts[i];
      const cls = 'dot' + (p.wr ? ' wr' : '') + (i === chain.length - 1 ? ' latest' : '');
      const tag = p.wr && y - 11 > 8 ? `<text class="wr-tag" x="${x.toFixed(1)}" y="${(y - 11).toFixed(1)}" text-anchor="middle">WR</text>` : '';
      return `<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.wr ? 5.5 : (i === chain.length - 1 ? 5 : 4)}" tabindex="0" data-i="${i}" data-delta="${delta == null ? '' : delta.toFixed(3)}"><title>${esc(fmtDate(p.d))} · ${esc(fmtTime(p.t))}${p.wr ? ' · WR' : ''}</title></circle>${tag}`;
    }).join('');

    return `<svg class="pf-chart" viewBox="0 0 ${W} ${H}" role="img">
      <defs><linearGradient id="pfChartGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--pf)" stop-opacity="0.2"/><stop offset="100%" stop-color="var(--pf)" stop-opacity="0"/></linearGradient></defs>
      ${gridHtml}
      <path class="step-area" d="${area}"/>
      <path class="step-line" d="${line}"/>
      ${dots}
    </svg>`;
  }

  function resolveSid(p) {
    if (!p) return null;
    if (p.src_id) return p.src_id;
    const row = (window.WORLD_DATA || []).find(r => String(r.name).toLowerCase() === String(p.src_name || '').toLowerCase());
    return row && row.sid ? row.sid : null;
  }

  function renderBody(slot, p) {
    const sid = resolveSid(p);
    const hist = sid && window.HISTORY_DATA ? window.HISTORY_DATA[sid] : null;
    const keys = hist ? sortCats(Object.keys(hist).filter(k => hist[k] && hist[k].length)) : [];
    if (!keys.length) {
      slot.innerHTML = '';
      return;
    }
    const pkey = sid || p.src_name;
    let cat = selectedCatByPlayer[pkey];
    if (!cat || !hist[cat]) cat = hist.any ? 'any' : keys[0];
    selectedCatByPlayer[pkey] = cat;
    const chain = hist[cat];
    const catKey = cat.split(':')[0];

    slot.innerHTML = `
      <div class="pf-history-head">
        <h3 class="pf-history-title">${esc(tr('title'))}</h3>
        <span class="pf-hint">${esc(tr('hint'))}</span>
      </div>
      <div class="pf-history-cats">${keys.map(k => `<button type="button" class="pf-history-cat${k === cat ? ' active' : ''}" data-cat="${esc(k)}">${esc(catLabel(k))}</button>`).join('')}</div>
      <div class="pf-chart-wrap">${buildChart(chain, catKey)}<div class="pf-chart-tip"></div></div>
      <div class="pf-hist-list">
        ${chain.map((pt, i) => ({ pt, i })).reverse().map(({ pt, i }) => {
          const delta = i > 0 ? chain[i - 1].t - pt.t : null;
          const href = pt.r ? `https://www.speedrun.com/run/${encodeURIComponent(pt.r)}` : 'https://www.speedrun.com/user/' + encodeURIComponent(p.src_name);
          return `<a class="pf-hist-row${pt.wr ? ' is-wr' : ''}" href="${esc(href)}" target="_blank" rel="noopener">
            <span class="pf-hist-date">${esc(fmtDate(pt.d))}</span>
            <span class="pf-hist-time">${esc(fmtTime(pt.t))}${pt.wr ? '<span class="pf-hist-wr" title="' + esc(tr('wr')) + '">WR</span>' : ''}</span>
            <span class="pf-hist-delta">${delta == null ? esc(tr('first')) : esc(fmtDelta(delta))}</span>
            <span class="pf-hist-go">↗</span>
          </a>`;
        }).join('')}
      </div>`;

    slot.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => {
      selectedCatByPlayer[pkey] = b.dataset.cat;
      renderBody(slot, p);
    }));

    const wrap = slot.querySelector('.pf-chart-wrap');
    const tip = slot.querySelector('.pf-chart-tip');
    const showTip = (dot) => {
      const i = Number(dot.dataset.i);
      const pt = chain[i];
      const delta = dot.dataset.delta ? `−${Number(dot.dataset.delta).toFixed(2)}s` : tr('first');
      tip.innerHTML = `<b>${esc(fmtTime(pt.t))}${pt.wr ? ' · WR' : ''}</b>${esc(fmtDate(pt.d))} · <span>${esc(delta)}</span>`;
      const wrapRect = wrap.getBoundingClientRect();
      const dotRect = dot.getBoundingClientRect();
      tip.classList.add('show');
      const left = Math.max(8, Math.min(dotRect.left - wrapRect.left - 40, wrapRect.width - tip.offsetWidth - 8));
      const top = Math.max(4, dotRect.top - wrapRect.top - tip.offsetHeight - 10);
      tip.style.left = left + 'px';
      tip.style.top = top + 'px';
    };
    slot.querySelectorAll('.dot').forEach(dot => {
      dot.addEventListener('mouseenter', () => showTip(dot));
      dot.addEventListener('focus', () => showTip(dot));
      dot.addEventListener('mouseleave', () => tip.classList.remove('show'));
      dot.addEventListener('blur', () => tip.classList.remove('show'));
      const open = () => { if (chain[Number(dot.dataset.i)].r) window.open(`https://www.speedrun.com/run/${encodeURIComponent(chain[Number(dot.dataset.i)].r)}`, '_blank', 'noopener'); };
      dot.addEventListener('click', open);
      dot.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); open(); } });
    });
  }

  function mount(slot, p) {
    if (slot) renderBody(slot, p);
  }

  window.LNProfileHistory = { mount, catLabel, sortCats, resolveSid };
})();
