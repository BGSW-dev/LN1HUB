(function () {
  const root = document.getElementById('kb2-root');
  if (!root) return;

  const D = window.DATA || {};
  const terms = D.terms || [];
  const guides = D.guides || [];
  const files = D.files || [];
  const { esc, getLangVal, videoEmbed } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е');

  const input = document.getElementById('kb2-search-input');
  const btn = document.getElementById('kb2-search-btn');
  const suggest = document.getElementById('kb2-suggest');
  const modal = document.getElementById('kb2-modal');
  let activeIdx = -1;

  function findItems(q) {
    const tokens = norm(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    const l = lang();
    const out = [];
    for (const term of terms) {
      const title = term.alt ? `${term.term} (${term.alt})` : term.term;
      const def = getLangVal(term.definition, l);
      const hay = norm([title, def, (getLangVal(term.body, l) || []).join(' ')].join(' '));
      if (tokens.every(t => hay.includes(t))) out.push({ kind: 'term', slug: term.slug, title, desc: def });
    }
    for (const g of guides) {
      const title = getLangVal(g.title, l);
      const desc = getLangVal(g.description, l);
      if (tokens.every(t => norm(title + ' ' + desc).includes(t))) out.push({ kind: 'guide', slug: g.slug, title, desc });
    }
    for (const f of files) {
      const title = getLangVal(f.title, l);
      const desc = getLangVal(f.description, l);
      if (tokens.every(t => norm(title + ' ' + desc).includes(t))) out.push({ kind: 'file', slug: f.slug, title, desc });
    }
    return out.slice(0, 7);
  }

  function closeSuggest() { suggest.hidden = true; suggest.replaceChildren(); activeIdx = -1; }

  function renderSuggest() {
    const q = input.value.trim();
    if (!q) return closeSuggest();
    const items = findItems(q);
    suggest.replaceChildren();
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = lang() === 'en' ? 'Nothing found' : 'Ничего не найдено';
      suggest.append(li);
    } else {
      items.forEach((it, i) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.idx = i;
        const strong = document.createElement('b'); strong.textContent = it.title;
        const span = document.createElement('span'); span.textContent = it.desc;
        b.append(strong, span);
        b.addEventListener('click', () => openItem(it));
        li.append(b);
        suggest.append(li);
      });
    }
    activeIdx = -1;
    suggest.hidden = false;
  }

  function submitSearch() {
    const items = findItems(input.value);
    if (items.length) openItem(items[Math.max(0, activeIdx)]);
    else if (input.value.trim()) {
      renderSuggest();
    }
  }

  function openItem(it) {
    closeSuggest();
    if (it.kind === 'file') { location.href = 'files.html'; return; }
    if (it.kind === 'guide') { openGuides(); return; }
    openTerms(it.slug);
  }

  function termHtml(term) {
    const l = lang();
    const body = getLangVal(term.body, l) || [];
    const items = term.items || [];
    return `<article class="kb2-term" id="kb2-term-${esc(term.slug)}">
      <h3>${esc(term.term)}</h3>
      ${term.alt ? `<p class="kb2-term-alt">${esc(term.alt)}</p>` : ''}
      <p class="kb2-term-def">${esc(getLangVal(term.definition, l))}</p>
      ${body.map(p => `<p>${esc(p)}</p>`).join('')}
      ${items.length ? `<ul>${items.map(it => `<li><b>${esc(it.label)}</b><span>${esc(getLangVal(it.text, l))}</span></li>`).join('')}</ul>` : ''}
    </article>`;
  }

  function openTerms(focusSlug) {
    modal.innerHTML = `
      <div class="kb2-modal-head">
        <h2>${esc(t('tab_terms'))} · ${terms.length}</h2>
        <button class="kb2-modal-close" type="button" aria-label="${esc(t('modal_ok'))}">×</button>
      </div>
      <div class="kb2-modal-body">${terms.map(termHtml).join('')}</div>`;
    modal.querySelector('.kb2-modal-close').addEventListener('click', () => modal.close());
    if (!modal.open) modal.showModal();
    if (focusSlug) {
      const el = modal.querySelector('#kb2-term-' + CSS.escape(focusSlug));
      if (el) {
        el.scrollIntoView({ block: 'center' });
        el.style.borderColor = 'var(--accent)';
      }
    }
  }

  function openGuides() {
    const l = lang();
    modal.innerHTML = `
      <div class="kb2-modal-head">
        <h2>${esc(t('tab_guides'))}</h2>
        <button class="kb2-modal-close" type="button" aria-label="${esc(t('modal_ok'))}">×</button>
      </div>
      <div class="kb2-modal-body">
        <p style="margin:0 0 14px;color:var(--muted);font-size:0.9rem;">${esc(t('kb2_soon'))}</p>
        ${guides.map(g => {
          const embed = videoEmbed(g.video);
          return `<article class="kb2-term">
            <h3>${esc(getLangVal(g.title, l))}</h3>
            <p>${esc(getLangVal(g.description, l))}</p>
            ${embed ? `<p><a href="${esc(g.video)}" target="_blank" rel="noopener" style="color:var(--accent)">Watch ↗</a></p>` : `<p style="color:var(--accent)">${esc(t('video_soon'))}</p>`}
          </article>`;
        }).join('')}
      </div>`;
    modal.querySelector('.kb2-modal-close').addEventListener('click', () => modal.close());
    if (!modal.open) modal.showModal();
  }

  input.addEventListener('input', renderSuggest);
  input.addEventListener('keydown', (e) => {
    const opts = [...suggest.querySelectorAll('button[data-idx]')];
    if (e.key === 'Escape') return closeSuggest();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!opts.length) return;
      e.preventDefault();
      activeIdx = e.key === 'ArrowDown' ? (activeIdx + 1) % opts.length : (activeIdx - 1 + opts.length) % opts.length;
      opts.forEach((o, i) => o.classList.toggle('active', i === activeIdx));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submitSearch();
    }
  });
  btn.addEventListener('click', submitSearch);
  document.addEventListener('click', (e) => { if (!e.target.closest('.kb2-search')) closeSuggest(); });
  document.querySelectorAll('[data-kb-open]').forEach(c => c.addEventListener('click', () => {
    if (c.dataset.kbOpen === 'guides') openGuides();
    else openTerms();
  }));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(closeSuggest, 80); });
  const focusSlug = new URLSearchParams(location.search).get('term');
  if (focusSlug) openTerms(focusSlug);
})();
