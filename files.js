(function () {
  const root = document.getElementById('fl-root');
  if (!root) return;

  const CATS = ['all', 'splits', 'autosplitters', 'trainers', 'mods', 'other'];
  const CAT_KEYS = { all: 'fl_all', splits: 'fl_splits', autosplitters: 'fl_autosplitters', trainers: 'fl_trainers', mods: 'fl_mods', other: 'fl_other' };
  const { esc, getLangVal } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е');

  let sb = null;
  let pub = null;
  let allFiles = [];
  let activeCat = 'all';
  let isAdmin = false;
  let dbReady = true;
  let firstRender = true;
  const CACHE_KEY = 'ln_files_cache_v1';

  function readFileCache() {
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE_KEY));
      return Array.isArray(c) ? c : null;
    } catch (e) { return null; }
  }

  function writeFileCache(rows) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(rows)); } catch (e) {}
  }

  const nav = document.getElementById('fl-nav');
  const grid = document.getElementById('fl-grid');
  const searchInput = document.getElementById('fl-search-input');
  const addBtn = document.getElementById('fl-add-btn');
  const modal = document.getElementById('fl-upload-modal');

  function extOf(f) {
    const src = f.file_name || f.url || f.format || '';
    const clean = String(src).split(/[?#]/)[0];
    const m = clean.match(/\.([a-z0-9]{1,6})$/i);
    const ext = m ? m[1].toUpperCase() : String(f.format || 'FILE').toUpperCase().slice(0, 5);
    return ext || 'FILE';
  }

  function fmtSize(f) {
    if (f.size) return f.size;
    const b = Number(f.file_size) || 0;
    if (!b) return '';
    if (b < 1024) return b + ' B';
    if (b < 1048576) return Math.round(b / 1024) + ' KB';
    return (b / 1048576).toFixed(1) + ' MB';
  }

  function fmtDate(f) {
    if (f.date) return f.date;
    const d = f.created_at ? new Date(f.created_at) : null;
    if (!d || isNaN(d)) return '';
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
  }

  function fallbackFiles() {
    return ((window.DATA && window.DATA.files) || []).map(f => ({
      id: f.slug,
      title: f.title,
      description: f.description,
      category: f.type === 'autosplitter' ? 'autosplitters' : (f.type === 'layout' ? 'other' : f.type),
      url: f.url,
      format: f.format,
      size: f.size,
      date: f.date || '',
      local: true,
    }));
  }

  function isAdminRow(p) {
    return !!p && (String(p.role || '').toLowerCase() === 'admin' || (Array.isArray(p.badges) && p.badges.some(b => String(b).toLowerCase() === 'admin')));
  }

  function renderNav() {
    const q = norm(searchInput.value);
    nav.innerHTML = CATS.map(c => {
      const count = c === 'all' ? allFiles.length : allFiles.filter(f => f.category === c).length;
      return `<button type="button" class="fl-nav-btn${activeCat === c ? ' active' : ''}" data-cat="${c}"><span>${esc(t(CAT_KEYS[c]))}</span><span class="cnt">${count}</span></button>`;
    }).join('');
    nav.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => {
      activeCat = b.dataset.cat;
      renderNav();
      renderGrid();
    }));
  }

  function renderGrid() {
    const l = lang();
    const q = norm(searchInput.value);
    const list = allFiles.filter(f => {
      if (activeCat !== 'all' && f.category !== activeCat) return false;
      if (!q) return true;
      return norm(getLangVal(f.title, l) + ' ' + getLangVal(f.description, l) + ' ' + (f.file_name || '')).includes(q);
    });
    if (!list.length) {
      grid.innerHTML = `<p class="fl-empty">${esc(t('fl_empty'))}</p>`;
      return;
    }
    const clock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    const sizeIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>';
    const dlIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"/></svg>';
    grid.innerHTML = list.map((f, i) => {
      const title = getLangVal(f.title, l);
      const desc = getLangVal(f.description, l);
      const dt = fmtDate(f);
      const sz = fmtSize(f);
      const href = f.url || (sb ? sb.storage.from('kb-files').getPublicUrl(f.file_path).data.publicUrl : '');
      const animStyle = firstRender ? ` style="--i:${Math.min(i, 10)}"` : ' style="animation:none"';
      return `<article class="fl-card" id="file-${esc(f.id)}"${animStyle}>
        <div class="fl-ext"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg><b>${esc(extOf(f))}</b></div>
        <div class="fl-card-main">
          <h3 class="fl-card-title">${esc(title)}</h3>
          ${desc ? `<p class="fl-card-desc">${esc(desc)}</p>` : ''}
          <div class="fl-card-meta">${dt ? `<span>${clock}${esc(dt)}</span>` : ''}${sz ? `<span>${sizeIco}${esc(sz)}</span>` : ''}</div>
        </div>
        <div class="fl-card-actions">
          ${isAdmin && !f.local ? `<button type="button" class="fl-del" data-del="${esc(f.id)}" aria-label="Delete">×</button>` : ''}
          ${href && href !== '#' ? `<a class="fl-dl" href="${esc(href)}" download="${esc(f.file_name || '')}" target="_blank" rel="noopener" aria-label="${esc(t('download'))}">${dlIco}</a>` : ''}
        </div>
      </article>`;
    }).join('');
    grid.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => deleteFile(b.dataset.del)));
  }

  async function loadFiles() {
    if (!pub) return;
    try {
      const r = await pub.from('kb_files').select('*').order('created_at', { ascending: false });
      if (r.error) {
        dbReady = false;
        if (!allFiles.length) allFiles = fallbackFiles();
      } else {
        dbReady = true;
        const next = r.data || [];
        const changed = JSON.stringify(next) !== JSON.stringify(allFiles);
        allFiles = next;
        writeFileCache(next);
        if (!changed) { renderNav(); return; }
      }
    } catch (e) {
      dbReady = false;
      if (!allFiles.length) allFiles = fallbackFiles();
    }
    renderNav();
    renderGrid();
    firstRender = false;
  }

  function openUploadModal() {
    if (!dbReady) { alert(t('fl_need_v4')); return; }
    const l = lang();
    modal.innerHTML = `
      <div class="fl-modal-head">
        <h2>${esc(t('fl_upload_title'))}</h2>
        <button type="button" class="fl-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <form class="fl-modal-body" id="fl-form">
        <label class="fl-field"><span>${esc(t('fl_title_ru'))} *</span><input type="text" name="title_ru" maxlength="90" required></label>
        <label class="fl-field"><span>${esc(t('fl_title_en'))}</span><input type="text" name="title_en" maxlength="90"></label>
        <label class="fl-field"><span>${esc(t('fl_desc_ru'))}</span><input type="text" name="desc_ru" maxlength="160"></label>
        <label class="fl-field"><span>${esc(t('fl_desc_en'))}</span><input type="text" name="desc_en" maxlength="160"></label>
        <label class="fl-field"><span>${esc(t('fl_category'))} *</span>
          <select name="category">${CATS.filter(c => c !== 'all').map(c => `<option value="${c}">${esc(t(CAT_KEYS[c]))}</option>`).join('')}</select>
        </label>
        <label class="fl-file-drop">
          <b id="fl-file-label">${esc(t('fl_select_file'))}</b>
          <span>${esc(t('fl_choose_file'))}</span>
          <input type="file" id="fl-file-input" required>
        </label>
        <p class="fl-form-msg" id="fl-form-msg"></p>
        <div class="fl-form-actions">
          <button type="button" class="fl-cancel" id="fl-cancel-btn">${esc(t('fl_cancel'))}</button>
          <button type="submit" class="fl-submit" id="fl-submit-btn">${esc(t('fl_add'))}</button>
        </div>
      </form>`;
    modal.querySelector('.fl-modal-close').addEventListener('click', () => modal.close());
    modal.querySelector('#fl-cancel-btn').addEventListener('click', () => modal.close());
    const fileInput = modal.querySelector('#fl-file-input');
    fileInput.addEventListener('change', () => {
      const f = fileInput.files[0];
      modal.querySelector('#fl-file-label').textContent = f ? `${f.name} · ${fmtSize({ file_size: f.size })}` : t('fl_select_file');
    });
    modal.querySelector('#fl-form').addEventListener('submit', uploadFile);
    modal.showModal();
  }

  async function uploadFile(e) {
    e.preventDefault();
    const form = e.target;
    const msg = modal.querySelector('#fl-form-msg');
    const submit = modal.querySelector('#fl-submit-btn');
    const file = modal.querySelector('#fl-file-input').files[0];
    if (!file) return;
    if (file.size > 52428800) { msg.textContent = t('fl_too_big'); return; }
    submit.disabled = true;
    msg.textContent = t('fl_uploading');

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, '_');
    const path = `${Date.now()}-${safeName}`;
    const titleRu = form.title_ru.value.trim();
    const titleEn = form.title_en.value.trim() || titleRu;
    const descRu = form.desc_ru.value.trim();
    const descEn = form.desc_en.value.trim() || descRu;

    const up = await sb.storage.from('kb-files').upload(path, file, { upsert: false });
    if (up.error) {
      msg.textContent = t('err') + up.error.message;
      submit.disabled = false;
      return;
    }
    const ins = await sb.from('kb_files').insert({
      title: { ru: titleRu, en: titleEn },
      description: { ru: descRu, en: descEn },
      category: form.category.value,
      file_path: path,
      file_name: file.name,
      file_size: file.size,
      created_by: (window.LNAuth.session() || {}).user?.id || null,
    });
    if (ins.error) {
      await sb.storage.from('kb-files').remove([path]);
      msg.textContent = t('err') + ins.error.message;
      submit.disabled = false;
      return;
    }
    modal.close();
    await loadFiles();
  }

  async function deleteFile(id) {
    const f = allFiles.find(x => x.id === id);
    if (!f || !confirm(t('fl_delete_confirm'))) return;
    const del = await sb.from('kb_files').delete().eq('id', id);
    if (del.error) { alert(del.error.message); return; }
    if (f.file_path) await sb.storage.from('kb-files').remove([f.file_path]);
    await loadFiles();
  }

  searchInput.addEventListener('input', () => { renderNav(); renderGrid(); });
  addBtn.addEventListener('click', openUploadModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(() => { renderNav(); renderGrid(); }, 80); });

  const cachedList = readFileCache();
  if (cachedList && cachedList.length) {
    allFiles = cachedList;
    renderNav();
    renderGrid();
    firstRender = false;
  }

  if (window.LNAuth) {
    window.LNAuth.ready.then((client) => {
      sb = client;
      pub = (window.LNAuth.publicSb && window.LNAuth.publicSb()) || client;
      isAdmin = isAdminRow(window.LNAuth.profile() || window.LNAuth.profileCache());
      addBtn.hidden = !isAdmin;
      loadFiles();
    });
    window.LNAuth.onChange(() => {
      const nextAdmin = isAdminRow(window.LNAuth.profile() || (window.LNAuth.session()?.__cached ? window.LNAuth.profileCache() : null));
      addBtn.hidden = !nextAdmin;
      if (nextAdmin !== isAdmin) {
        isAdmin = nextAdmin;
        renderGrid();
      }
    });
  } else {
    allFiles = fallbackFiles();
    renderNav();
    renderGrid();
  }
})();
