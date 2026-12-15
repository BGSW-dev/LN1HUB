(function () {
  const root = document.getElementById('nw-root');
  if (!root) return;

  const CATS = ['all', 'records', 'strategies', 'events', 'files', 'mods'];
  const CAT_KEYS = { all: 'nw_all', records: 'nw_records', strategies: 'nw_strategies', events: 'nw_events', files: 'nw_files', mods: 'nw_mods' };
  const { esc, getLangVal } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');

  let sb = null;
  let pub = null;
  let posts = [];
  let filesList = [];
  let activeCat = 'all';
  let isAdmin = false;
  let dbReady = true;
  let editingId = null;
  const CACHE_KEY = 'ln_news_cache_v1';

  const listBox = document.getElementById('nw-list');
  const catsBox = document.getElementById('nw-cats');
  const addBtn = document.getElementById('nw-add-btn');
  const readerModal = document.getElementById('nw-reader-modal');
  const adminModal = document.getElementById('nw-admin-modal');

  function isAdminRow(p) {
    return !!p && (String(p.role || '').toLowerCase() === 'admin' || (Array.isArray(p.badges) && p.badges.some(b => String(b).toLowerCase() === 'admin')));
  }

  function fallbackPosts() {
    return (window.NEWS_DATA || []).map(n => ({
      id: 'local-' + n.id,
      title: typeof n.title === 'object' ? n.title : { ru: n.title, en: n.title },
      excerpt: typeof n.desc === 'object' ? n.desc : { ru: n.desc || '', en: n.desc || '' },
      body: typeof n.desc === 'object' ? n.desc : { ru: n.desc || '', en: n.desc || '' },
      category: 'events',
      published_at: n.date ? n.date.split('.').reverse().join('-') : '',
      local: true,
    }));
  }

  function fmtDate(iso) {
    if (!iso) return '';
    const [y, m, d] = String(iso).slice(0, 10).split('-');
    return lang() === 'en' ? `${m}/${d}/${y}` : `${d}.${m}.${y}`;
  }

  function render() {
    catsBox.innerHTML = CATS.map(c => {
      const count = c === 'all' ? posts.length : posts.filter(p => p.category === c).length;
      return `<button type="button" class="nw-cat${activeCat === c ? ' active' : ''}" data-cat="${c}"><span>${esc(t(CAT_KEYS[c]))}</span><span class="cnt">${count}</span></button>`;
    }).join('');
    catsBox.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { activeCat = b.dataset.cat; render(); }));

    const l = lang();
    const visible = activeCat === 'all' ? posts : posts.filter(p => p.category === activeCat);
    if (!visible.length) {
      listBox.innerHTML = `<p class="nw-empty">${esc(t('nw_empty'))}</p>`;
      return;
    }
    const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    listBox.innerHTML = visible.map((p, i) => {
      const title = getLangVal(p.title, l);
      const desc = getLangVal(p.excerpt, l);
      const cardAdmin = isAdmin && !p.local ? `<div class="nw-card-admin">
        <button type="button" class="nw-mini-btn" data-edit-card="${esc(p.id)}" aria-label="${esc(t('nw_edit'))}">✎</button>
        <button type="button" class="nw-mini-btn danger" data-del-card="${esc(p.id)}" aria-label="Delete">×</button>
      </div>` : '';
      return `<article class="nw-card" data-id="${esc(p.id)}" style="--i:${Math.min(i, 8)}">
        ${cardAdmin}
        <div class="nw-thumb${p.image_url ? '' : ' empty'}">${p.image_url ? `<img src="${esc(p.image_url)}" alt="" loading="lazy">` : '<img src="img/kb/ln1-logo.png" alt="" style="width:60%;height:auto;object-fit:contain;">'}</div>
        <div>
          <div class="nw-meta"><span>${esc(fmtDate(p.published_at))}</span><span class="nw-tag">${esc(t(CAT_KEYS[p.category] || 'nw_events'))}</span></div>
          <h3 class="nw-card-title">${esc(title)}</h3>
          ${desc ? `<p class="nw-card-desc">${esc(desc)}</p>` : ''}
        </div>
        <span class="nw-arrow">${arrow}</span>
      </article>`;
    }).join('');
    listBox.querySelectorAll('[data-id]').forEach(c => c.addEventListener('click', () => {
      const p = posts.find(x => x.id === c.dataset.id);
      if (p) openReader(p);
    }));
    listBox.querySelectorAll('[data-edit-card]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = posts.find(x => x.id === b.dataset.editCard);
      if (p) openEditor(p);
    }));
    listBox.querySelectorAll('[data-del-card]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      deletePost(b.dataset.delCard);
    }));
  }

  function openReader(p, isPreview = false) {
    const l = lang();
    const title = getLangVal(p.title, l);
    const other = l === 'ru' ? 'en' : 'ru';
    const rawBody = typeof p.body === 'string' ? p.body : (getLangVal(p.body, l) || getLangVal(p.body, other));
    const rawExcerpt = typeof p.excerpt === 'string' ? p.excerpt : (getLangVal(p.excerpt, l) || getLangVal(p.excerpt, other));
    const body = rawBody || rawExcerpt;
    const extras = Array.isArray(p.extra_images) ? p.extra_images : [];
    const links = Array.isArray(p.links) ? p.links : [];
    const linkedFile = filesList.find(f => f.id === p.file_id);
    const adminBar = !isPreview && isAdmin && !p.local ? `<div class="nw-admin-bar">
      <button type="button" class="nw-mini-btn" id="nw-edit-post">${esc(t('nw_edit'))}</button>
      <button type="button" class="nw-mini-btn danger" id="nw-del-post">×</button>
    </div>` : '';

    readerModal.innerHTML = `
      <div class="nw-modal-head">
        <div class="nw-meta"><span>${esc(fmtDate(p.published_at))}</span><span class="nw-tag">${esc(t(CAT_KEYS[p.category] || 'nw_events'))}</span></div>
        ${adminBar}
        <button type="button" class="nw-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <div class="nw-modal-body">
        <h2 style="margin:0;font-size:1.5rem;line-height:1.25;">${esc(title)}</h2>
        ${p.image_url ? `<img class="nw-hero-img" src="${esc(p.image_url)}" alt="">` : ''}
        ${body ? `<p class="nw-reader-p">${esc(body)}</p>` : ''}
        ${extras.length ? `<div class="nw-extra-grid">${extras.map(u => `<img src="${esc(u)}" alt="" loading="lazy" data-full="${esc(u)}">`).join('')}</div>` : ''}
        ${linkedFile ? `<a class="nw-file-cta" href="files.html#file-${esc(linkedFile.id)}">${esc(t('nw_go_file'))}: ${esc(getLangVal(linkedFile.title, l))} ↗</a>` : ''}
        ${links.length ? `<div class="nw-links-box"><h4>${esc(t('nw_links_title'))}</h4>${links.map(lk => `<a href="${esc(lk.url)}" target="_blank" rel="noopener">${esc(lk.label || lk.url)} ↗</a>`).join('')}</div>` : ''}
      </div>`;
    readerModal.querySelector('.nw-modal-close').addEventListener('click', () => readerModal.close());
    readerModal.querySelectorAll('[data-full]').forEach(im => im.addEventListener('click', () => window.open(im.dataset.full, '_blank', 'noopener')));
    const editBtn = readerModal.querySelector('#nw-edit-post');
    if (editBtn) editBtn.addEventListener('click', () => { readerModal.close(); openEditor(p); });
    const delBtn = readerModal.querySelector('#nw-del-post');
    if (delBtn) delBtn.addEventListener('click', () => deletePost(p.id));
    readerModal.showModal();
  }

  function linksToText(links) {
    return (links || []).map(lk => `${lk.label} | ${lk.url}`).join('\n');
  }
  function textToLinks(str) {
    return String(str || '').split('\n').map(x => x.trim()).filter(Boolean).map(line => {
      const i = line.indexOf('|');
      return i === -1 ? { label: line.trim(), url: line.trim() } : { label: line.slice(0, i).trim(), url: line.slice(i + 1).trim() };
    }).filter(lk => /^https?:\/\//i.test(lk.url));
  }

  async function openEditor(p = null) {
    if (!dbReady) { alert(t('nw_need_v10')); return; }
    editingId = p ? p.id : null;
    if (!filesList.length && pub) {
      const fr = await pub.from('kb_files').select('id,title').order('created_at', { ascending: false });
      if (!fr.error) filesList = fr.data || [];
    }
    const l = lang();
    adminModal.innerHTML = `
      <div class="nw-modal-head">
        <h2>${esc(p ? t('nw_edit') : t('nw_add'))}</h2>
        <button type="button" class="nw-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <form class="nw-modal-body" id="nw-form">
        <div class="nw-row2">
          <label class="nw-field"><span>${esc(t('fl_title_ru'))} *</span><input type="text" name="title_ru" maxlength="120" value="${esc(p ? getLangVal(p.title, 'ru') : '')}" required></label>
          <label class="nw-field"><span>${esc(t('fl_title_en'))}</span><input type="text" name="title_en" maxlength="120" value="${esc(p ? getLangVal(p.title, 'en') : '')}"></label>
        </div>
        <div class="nw-row2">
          <label class="nw-field"><span>${esc(t('nw_excerpt_ru'))}</span><input type="text" name="excerpt_ru" maxlength="220" value="${esc(p ? getLangVal(p.excerpt, 'ru') : '')}"></label>
          <label class="nw-field"><span>${esc(t('nw_excerpt_en'))}</span><input type="text" name="excerpt_en" maxlength="220" value="${esc(p ? getLangVal(p.excerpt, 'en') : '')}"></label>
        </div>
        <div class="nw-row2">
          <label class="nw-field"><span>${esc(t('nw_body_ru'))}</span><textarea name="body_ru" rows="4">${esc(p ? getLangVal(p.body, 'ru') : '')}</textarea></label>
          <label class="nw-field"><span>${esc(t('nw_body_en'))}</span><textarea name="body_en" rows="4">${esc(p ? getLangVal(p.body, 'en') : '')}</textarea></label>
        </div>
        <div class="nw-row3">
          <label class="nw-field"><span>${esc(t('nw_category'))} *</span>
            <select name="category">${CATS.filter(c => c !== 'all').map(c => `<option value="${c}"${p && p.category === c ? ' selected' : ''}>${esc(t(CAT_KEYS[c]))}</option>`).join('')}</select>
          </label>
          <label class="nw-field"><span>${esc(t('nw_date'))}</span><input type="date" name="published_at" value="${p && p.published_at ? String(p.published_at).slice(0, 10) : new Date().toISOString().slice(0, 10)}"></label>
          <label class="nw-field"><span>${esc(t('nw_link_file'))}</span>
            <select name="file_id"><option value="">${esc(t('nw_no_file'))}</option>${filesList.map(f => `<option value="${esc(f.id)}"${p && p.file_id === f.id ? ' selected' : ''}>${esc(getLangVal(f.title, l))}</option>`).join('')}</select>
          </label>
        </div>
        <div class="nw-row2">
          <label class="nw-field"><span>${esc(t('nw_main_img'))}</span><input type="url" name="image_url" placeholder="https://..." value="${esc(p && p.image_url ? p.image_url : '')}"></label>
          <label class="nw-file-pick"><span id="nw-main-prev">${p && p.image_url ? `<img src="${esc(p.image_url)}" alt="">` : esc(t('hf_choose_img'))}</span><input type="file" id="nw-main-file" accept="image/*"></label>
        </div>
        <div class="nw-row2">
          <label class="nw-field"><span>${esc(t('nw_extra_urls'))}</span><textarea name="extra_urls" rows="2">${esc(p && Array.isArray(p.extra_images) ? p.extra_images.join('\n') : '')}</textarea></label>
          <label class="nw-file-pick"><span>${esc(t('nw_extra_imgs'))}</span><input type="file" id="nw-extra-files" accept="image/*" multiple></label>
        </div>
        <div class="nw-prev-strip" id="nw-extra-prev">${p && Array.isArray(p.extra_images) ? p.extra_images.map(u => `<img src="${esc(u)}" alt="">`).join('') : ''}</div>
        <label class="nw-field"><span>${esc(t('nw_links_hint'))}</span><textarea name="links" rows="2">${esc(p ? linksToText(p.links) : '')}</textarea></label>
        <p class="nw-form-msg" id="nw-form-msg"></p>
        <div class="nw-form-actions">
          <button type="button" class="nw-preview-btn" id="nw-preview-btn">${esc(t('nw_preview'))}</button>
          <span style="flex:1"></span>
          <button type="button" class="nw-cancel" id="nw-cancel-btn">${esc(t('fl_cancel'))}</button>
          <button type="submit" class="nw-submit" id="nw-submit-btn">${esc(t('g_save'))}</button>
        </div>
      </form>`;
    const form = adminModal.querySelector('#nw-form');
    const mainInput = adminModal.querySelector('#nw-main-file');
    mainInput.addEventListener('change', () => {
      const f = mainInput.files[0];
      adminModal.querySelector('#nw-main-prev').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" alt="">` : (form.image_url.value ? `<img src="${esc(form.image_url.value)}" alt="">` : esc(t('hf_choose_img')));
    });
    const extraInput = adminModal.querySelector('#nw-extra-files');
    const syncExtraPrev = () => {
      const urls = String(form.extra_urls.value || '').split('\n').map(x => x.trim()).filter(Boolean);
      const files = [...extraInput.files].map(f => URL.createObjectURL(f));
      adminModal.querySelector('#nw-extra-prev').innerHTML = [...urls, ...files].map(u => `<img src="${esc(u)}" alt="">`).join('');
    };
    extraInput.addEventListener('change', syncExtraPrev);
    form.extra_urls.addEventListener('input', syncExtraPrev);
    adminModal.querySelector('#nw-preview-btn').addEventListener('click', () => {
      const titleRu = form.title_ru.value.trim() || '—';
      const exRu = form.excerpt_ru.value.trim();
      const mainFile = mainInput.files[0];
      const previewPost = {
        title: { ru: titleRu, en: form.title_en.value.trim() || titleRu },
        excerpt: { ru: exRu, en: form.excerpt_en.value.trim() || exRu },
        body: { ru: form.body_ru.value.trim() || exRu, en: form.body_en.value.trim() },
        category: form.category.value,
        published_at: form.published_at.value,
        image_url: mainFile ? URL.createObjectURL(mainFile) : (form.image_url.value.trim() || null),
        extra_images: [...String(form.extra_urls.value || '').split('\n').map(x => x.trim()).filter(Boolean), ...[...extraInput.files].map(f => URL.createObjectURL(f))],
        file_id: form.file_id.value || null,
        links: textToLinks(form.links.value),
      };
      openReader(previewPost, true);
    });
    adminModal.querySelector('.nw-modal-close').addEventListener('click', () => adminModal.close());
    adminModal.querySelector('#nw-cancel-btn').addEventListener('click', () => adminModal.close());
    adminModal.querySelector('#nw-form').addEventListener('submit', savePost);
    adminModal.showModal();
  }

  async function uploadImg(file) {
    if (file.size > 52428800) throw new Error(t('fl_too_big'));
    const safe = file.name.replace(/[^a-zA-Z0-9._-]+/g, '_');
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${safe}`;
    const up = await sb.storage.from('news-images').upload(path, file, { upsert: false });
    if (up.error) throw new Error(up.error.message);
    return sb.storage.from('news-images').getPublicUrl(path).data.publicUrl;
  }

  async function savePost(e) {
    e.preventDefault();
    const form = e.target;
    const msg = adminModal.querySelector('#nw-form-msg');
    const btn = adminModal.querySelector('#nw-submit-btn');
    btn.disabled = true;
    msg.textContent = t('g_saving');
    try {
      const mainFile = adminModal.querySelector('#nw-main-file').files[0];
      const extraFiles = [...adminModal.querySelector('#nw-extra-files').files];
      const imageUrl = mainFile ? await uploadImg(mainFile) : (form.image_url.value.trim() || null);
      const extraUrls = String(form.extra_urls.value || '').split('\n').map(x => x.trim()).filter(x => /^https:\/\//i.test(x));
      for (const f of extraFiles) extraUrls.push(await uploadImg(f));
      const titleRu = form.title_ru.value.trim();
      const titleEn = form.title_en.value.trim() || titleRu;
      const exRu = form.excerpt_ru.value.trim();
      const exEn = form.excerpt_en.value.trim() || exRu;
      const bodyRu = form.body_ru.value.trim() || exRu;
      const bodyEn = form.body_en.value.trim() || exEn || titleEn;
      const payload = {
        title: { ru: titleRu, en: titleEn },
        excerpt: { ru: exRu, en: exEn },
        body: { ru: bodyRu, en: bodyEn },
        category: form.category.value,
        published_at: form.published_at.value || new Date().toISOString().slice(0, 10),
        image_url: imageUrl,
        extra_images: extraUrls,
        file_id: form.file_id.value || null,
        links: textToLinks(form.links.value),
      };
      const res = editingId
        ? await sb.from('news').update(payload).eq('id', editingId).select('id')
        : await sb.from('news').insert({ ...payload, created_by: (window.LNAuth.session() || {}).user?.id || null }).select('id');
      if (res.error) throw res.error;
      if (!res.data || !res.data.length) throw new Error(t('noPerm') || 'RLS: 0 rows updated');
      adminModal.close();
      await loadNews();
    } catch (err) {
      msg.textContent = t('err') + (err.message || err);
      btn.disabled = false;
    }
  }

  async function deletePost(id) {
    if (!confirm(t('nw_delete_confirm'))) return;
    const del = await sb.from('news').delete().eq('id', id);
    if (del.error) { alert(del.error.message); return; }
    readerModal.close();
    await loadNews();
  }

  async function loadNews() {
    if (!pub) { posts = fallbackPosts(); render(); return; }
    try {
      const r = await pub.from('news').select('*').order('published_at', { ascending: false }).order('created_at', { ascending: false });
      if (r.error) {
        dbReady = false;
        if (!posts.length) posts = fallbackPosts();
      } else {
        dbReady = true;
        posts = r.data || [];
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(posts)); } catch (e) {}
      }
    } catch (e) {
      dbReady = false;
      if (!posts.length) posts = fallbackPosts();
    }
    render();
    const openId = new URLSearchParams(location.search).get('id');
    if (openId) {
      const p = posts.find(x => x.id === openId);
      if (p) openReader(p);
    }
  }

  addBtn.addEventListener('click', () => openEditor());
  readerModal.addEventListener('click', (e) => { if (e.target === readerModal) readerModal.close(); });
  adminModal.addEventListener('click', (e) => { if (e.target === adminModal) adminModal.close(); });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(render, 80); });

  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (Array.isArray(c)) posts = c;
  } catch (e) {}
  if (!posts.length) posts = fallbackPosts();
  render();

  if (window.LNAuth) {
    window.LNAuth.ready.then((client) => {
      sb = client;
      pub = (window.LNAuth.publicSb && window.LNAuth.publicSb()) || client;
      isAdmin = isAdminRow(window.LNAuth.profile() || window.LNAuth.profileCache());
      addBtn.hidden = !isAdmin;
      loadNews();
    });
    window.LNAuth.onChange(() => {
      const nextAdmin = isAdminRow(window.LNAuth.profile() || (window.LNAuth.session()?.__cached ? window.LNAuth.profileCache() : null));
      addBtn.hidden = !nextAdmin;
      if (nextAdmin !== isAdmin) { isAdmin = nextAdmin; render(); }
    });
  }
})();
