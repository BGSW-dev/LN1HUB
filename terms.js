(function () {
  const list = document.getElementById('tm-list');
  if (!list) return;

  const terms = (window.DATA && window.DATA.terms) || [];
  const { esc, getLangVal } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е');
  const input = document.getElementById('tm-search-input');

  function matches(term, q) {
    if (!q) return true;
    const tokens = norm(q).split(/\s+/).filter(Boolean);
    const l = lang();
    const hay = norm([
      term.term,
      term.alt || '',
      getLangVal(term.definition, l),
      (getLangVal(term.body, l) || []).join(' '),
      (term.items || []).map(it => `${it.label} ${getLangVal(it.text, l)}`).join(' '),
    ].join(' '));
    return tokens.every(t => hay.includes(t));
  }

  function render() {
    const q = input.value.trim();
    const visible = terms.map((term, i) => ({ term, i })).filter(({ term }) => matches(term, q));
    if (!visible.length) {
      list.innerHTML = `<p class="tm-empty">${lang() === 'en' ? 'Nothing found' : 'Ничего не найдено'}</p>`;
      return;
    }
    const l = lang();
    list.innerHTML = visible.map(({ term, i }) => {
      const img = `img/terms/${String((i % 15) + 1).padStart(2, '0')}.jpg`;
      const body = getLangVal(term.body, l) || [];
      const items = term.items || [];
      const altText = getLangVal(term.alt, l);
      const defText = getLangVal(term.definition, l);
      const showAlt = altText && norm(altText) !== norm(term.term);
      const showDef = defText && norm(defText) !== norm(term.term) && norm(defText) !== norm(altText);
      return `<article class="tm-card" id="${esc(term.slug)}" style="--i:${Math.min(i, 10)}">
        <div class="tm-media"><img src="${img}" alt="" loading="lazy" width="736" height="414"></div>
        <div class="tm-body">
          <h2 class="tm-name">${esc(term.term)}</h2>
          ${showAlt ? `<span class="tm-alt">${esc(altText)}</span>` : ''}
          ${showDef ? `<p class="tm-def">${esc(defText)}</p>` : ''}
          ${body.map(p => `<p class="tm-p">${esc(p)}</p>`).join('')}
          ${items.length ? `<ul class="tm-items">${items.map(it => `<li><b>${esc(it.label)}</b><span>${esc(getLangVal(it.text, l))}</span></li>`).join('')}</ul>` : ''}
        </div>
      </article>`;
    }).join('');
  }

  input.addEventListener('input', render);
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(render, 80); });

  render();
  if (location.hash.length > 1) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.classList.contains('tm-card')) {
      el.classList.add('flash');
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
      setTimeout(() => el.classList.remove('flash'), 2400);
    }
  }
})();
