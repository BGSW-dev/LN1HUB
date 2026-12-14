(function () {
  const list = document.getElementById('tm-list');
  if (!list) return;

  const { esc, getLangVal } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е');
  const input = document.getElementById('tm-search-input');
  const addBtn = document.getElementById('tm-add-btn');
  const modal = document.getElementById('tm-admin-modal');
  const CACHE_KEY = 'ln_terms_cache_v1';

  let sb = null;
  let pub = null;
  let terms = ((window.DATA && window.DATA.terms) || []).slice();
  let isAdmin = false;
  let dbReady = true;
  let editingId = null;

  function isAdminRow(p) {
    return !!p && (String(p.role || '').toLowerCase() === 'admin' || (Array.isArray(p.badges) && p.badges.some(b => String(b).toLowerCase() === 'admin')));
  }

  function matches(term, q) {
    if (!q) return true;
    const tokens = norm(q).split(/\s+/).filter(Boolean);
    const l = lang();
    const hay = norm([
      term.term,
      getLangVal(term.alt, l) || '',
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
      const img = term.image_url || `img/terms/${String((i % 15) + 1).padStart(2, '0')}.jpg`;
      const body = getLangVal(term.body, l) || [];
      const items = term.items || [];
      const altText = getLangVal(term.alt, l);
      const defText = getLangVal(term.definition, l);
      const showAlt = altText && norm(altText) !== norm(term.term);
      const showDef = defText && norm(defText) !== norm(term.term) && norm(defText) !== norm(altText);
      const actions = isAdmin && !term.local ? `<div class="tm-card-actions">
        <button type="button" class="tm-icon-btn" data-edit="${esc(term.id)}" aria-label="${esc(t('tm_edit'))}">✎</button>
        <button type="button" class="tm-icon-btn danger" data-del="${esc(term.id)}" aria-label="Delete">×</button>
      </div>` : '';
      return `<article class="tm-card" id="${esc(term.slug)}" style="--i:${Math.min(i, 10)}">
        ${actions}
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

    list.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => {
      const term = terms.find(x => x.id === b.dataset.edit);
      if (term) openEditor(term);
    }));
    list.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => deleteTerm(b.dataset.del)));
  }

  function slugify(s) {
    return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || ('term-' + Date.now());
  }

  function itemsToText(items) {
    return (items || []).map(it => `${it.label} | ${getLangVal(it.text, 'ru')} | ${getLangVal(it.text, 'en')}`).join('\n');
  }

  function textToItems(str) {
    return String(str || '').split('\n').map(line => line.trim()).filter(Boolean).map(line => {
      const parts = line.split('|').map(x => x.trim());
      return { label: parts[0] || '', text: { ru: parts[1] || parts[0] || '', en: parts[2] || parts[1] || parts[0] || '' } };
    });
  }

  function openEditor(term = null) {
    if (!dbReady) { alert(t('tm_need_v8')); return; }
    editingId = term ? term.id : null;
    const showImport = !terms.some(x => !x.local);
    modal.innerHTML = `
      <div class="tm-modal-head">
        <h2>${esc(term ? t('tm_edit') : t('tm_add'))}</h2>
        <button type="button" class="tm-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <form class="tm-modal-body" id="tm-form">
        ${showImport ? `<button type="button" class="tm-import-btn" id="tm-import">${esc(t('tm_import'))}</button>` : ''}
        <div class="tm-row2">
          <label class="tm-field"><span>${esc(t('tm_term_name'))}</span><input type="text" name="term" maxlength="48" value="${esc(term ? term.term : '')}" required></label>
          <label class="tm-field"><span>${esc(t('tm_slug'))}</span><input type="text" name="slug" maxlength="48" value="${esc(term ? term.slug : '')}"></label>
        </div>
        <div class="tm-row2">
          <label class="tm-field"><span>${esc(t('tm_alt_ru'))}</span><input type="text" name="alt_ru" maxlength="60" value="${esc(term ? getLangVal(term.alt, 'ru') : '')}"></label>
          <label class="tm-field"><span>${esc(t('tm_alt_en'))}</span><input type="text" name="alt_en" maxlength="60" value="${esc(term ? getLangVal(term.alt, 'en') : '')}"></label>
        </div>
        <div class="tm-row2">
          <label class="tm-field"><span>${esc(t('tm_def_ru'))}</span><input type="text" name="def_ru" maxlength="160" value="${esc(term ? getLangVal(term.definition, 'ru') : '')}" required></label>
          <label class="tm-field"><span>${esc(t('tm_def_en'))}</span><input type="text" name="def_en" maxlength="160" value="${esc(term ? getLangVal(term.definition, 'en') : '')}" required></label>
        </div>
        <div class="tm-row2">
          <label class="tm-field"><span>${esc(t('tm_body_ru'))}</span><textarea name="body_ru" rows="3">${esc(term ? (getLangVal(term.body, 'ru') || []).join('\n') : '')}</textarea></label>
          <label class="tm-field"><span>${esc(t('tm_body_en'))}</span><textarea name="body_en" rows="3">${esc(term ? (getLangVal(term.body, 'en') || []).join('\n') : '')}</textarea></label>
        </div>
        <label class="tm-field"><span>${esc(t('tm_items_hint'))}</span><textarea name="items" rows="2">${esc(term ? itemsToText(term.items) : '')}</textarea></label>
        <div class="tm-row2">
          <label class="tm-field"><span>${esc(t('tm_order'))}</span><input type="number" name="sort_order" value="${term ? (term.sort_order || 0) : terms.length + 1}"></label>
          <label class="tm-field"><span>${esc(t('tm_image'))}</span><input type="url" name="image_url" placeholder="https://..." value="${esc(term && term.image_url ? term.image_url : '')}"></label>
        </div>
        <label class="tm-file-pick"><span id="tm-img-preview">${term && term.image_url ? `<img src="${esc(term.image_url)}" alt="">` : esc(t('tm_choose_img'))}</span><input type="file" id="tm-img-file" accept="image/*"></label>
        <p class="tm-form-msg" id="tm-form-msg"></p>
        <div class="tm-form-actions">
          <button type="button" class="tm-cancel" id="tm-cancel-btn">${esc(t('fl_cancel'))}</button>
          <button type="submit" class="tm-submit" id="tm-submit-btn">${esc(t('g_save'))}</button>
        </div>
      </form>`;

    const form = modal.querySelector('#tm-form');
    form.elements.term.addEventListener('input', () => { if (!editingId) form.elements.slug.value = slugify(form.elements.term.value); });
    modal.querySelector('.tm-modal-close').addEventListener('click', () => modal.close());
    modal.querySelector('#tm-cancel-btn').addEventListener('click', () => modal.close());
    const imp = modal.querySelector('#tm-import');
    if (imp) imp.addEventListener('click', importDefaults);
    form.addEventListener('submit', saveTerm);
    modal.showModal();
  }

  function lines(str) {
    return String(str || '').split('\n').map(x => x.trim()).filter(Boolean);
  }

  async function saveTerm(e) {
    e.preventDefault();
    const form = e.target;
    const msg = modal.querySelector('#tm-form-msg');
    const btn = modal.querySelector('#tm-submit-btn');
    btn.disabled = true;
    msg.textContent = t('g_saving');
    const altRu = form.alt_ru.value.trim(), altEn = form.alt_en.value.trim();
    const bodyRu = lines(form.body_ru.value), bodyEn = lines(form.body_en.value);
    const imgFile = modal.querySelector('#tm-img-file').files[0];
    let imageUrl = form.image_url.value.trim() || null;
    if (imgFile) {
      const safe = imgFile.name.replace(/[^a-zA-Z0-9._-]+/g, '_');
      const path = `${Date.now()}-${safe}`;
      const up = await sb.storage.from('term-images').upload(path, imgFile, { upsert: false });
      if (up.error) { msg.textContent = t('err') + up.error.message; btn.disabled = false; return; }
      imageUrl = sb.storage.from('term-images').getPublicUrl(path).data.publicUrl;
    }
    const payload = {
      image_url: imageUrl,
      term: form.term.value.trim(),
      slug: form.slug.value.trim() || slugify(form.term.value),
      alt: { ru: altRu || altEn, en: altEn },
      definition: { ru: form.def_ru.value.trim(), en: form.def_en.value.trim() },
      body: { ru: bodyRu.length ? bodyRu : [form.def_ru.value.trim()], en: bodyEn.length ? bodyEn : [form.def_en.value.trim()] },
      items: textToItems(form.items.value),
      sort_order: parseInt(form.sort_order.value, 10) || 0,
    };
    const res = editingId
      ? await sb.from('terms').update(payload).eq('id', editingId)
      : await sb.from('terms').insert({ ...payload, created_by: (window.LNAuth.session() || {}).user?.id || null });
    if (res.error) {
      msg.textContent = t('err') + (res.error.code === '23505' ? 'Slug: ' + res.error.message : res.error.message);
      btn.disabled = false;
      return;
    }
    modal.close();
    await loadTerms();
  }

  async function importDefaults() {
    const btn = modal.querySelector('#tm-import');
    const msg = modal.querySelector('#tm-form-msg');
    if (btn) btn.disabled = true;
    const src = ((window.DATA && window.DATA.terms) || []).map((term, i) => ({
      slug: term.slug,
      term: term.term,
      alt: typeof term.alt === 'object' ? term.alt : { ru: term.alt || '', en: '' },
      definition: term.definition,
      body: term.body,
      items: term.items || [],
      sort_order: i + 1,
    }));
    const res = await sb.from('terms').upsert(src, { onConflict: 'slug' });
    if (res.error) {
      msg.textContent = t('err') + res.error.message;
      if (btn) btn.disabled = false;
      return;
    }
    modal.close();
    await loadTerms();
  }

  async function deleteTerm(id) {
    if (!confirm(t('tm_delete_confirm'))) return;
    const del = await sb.from('terms').delete().eq('id', id);
    if (del.error) { alert(del.error.message); return; }
    await loadTerms();
  }

  async function loadTerms() {
    if (!pub) { render(); return; }
    try {
      const r = await pub.from('terms').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
      if (r.error) {
        dbReady = false;
      } else {
        dbReady = true;
        if (r.data && r.data.length) {
          terms = r.data;
          try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(terms)); } catch (e) {}
        } else {
          terms = ((window.DATA && window.DATA.terms) || []).map(x => ({ ...x, local: true }));
        }
      }
    } catch (e) {
      dbReady = false;
    }
    render();
  }

  input.addEventListener('input', render);
  addBtn.addEventListener('click', () => openEditor());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(render, 80); });

  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (Array.isArray(c) && c.length) terms = c;
  } catch (e) {}
  render();
  if (location.hash.length > 1) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.classList.contains('tm-card')) {
      el.classList.add('flash');
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
      setTimeout(() => el.classList.remove('flash'), 2400);
    }
  }

  if (window.LNAuth) {
    window.LNAuth.ready.then((client) => {
      sb = client;
      pub = (window.LNAuth.publicSb && window.LNAuth.publicSb()) || client;
      isAdmin = isAdminRow(window.LNAuth.profile() || window.LNAuth.profileCache());
      addBtn.hidden = !isAdmin;
      loadTerms();
    });
    window.LNAuth.onChange(() => {
      const nextAdmin = isAdminRow(window.LNAuth.profile() || (window.LNAuth.session()?.__cached ? window.LNAuth.profileCache() : null));
      addBtn.hidden = !nextAdmin;
      if (nextAdmin !== isAdmin) { isAdmin = nextAdmin; render(); }
    });
  }
})();
