(function () {
  const root = document.getElementById('hof-root');
  if (!root) return;

  const { esc, getLangVal } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const yearsBox = document.getElementById('hf-years');
  const addBtn = document.getElementById('hf-add-btn');
  const adminModal = document.getElementById('hf-admin-modal');
  const profileModal = document.getElementById('hf-profile-modal');

  let sb = null;
  let pub = null;
  let entries = [];
  let isAdmin = false;
  let dbReady = true;
  let draftSlots = [];
  let editingYear = null;
  const CACHE_KEY = 'ln_hof_cache_v1';

  function isAdminRow(p) {
    return !!p && (String(p.role || '').toLowerCase() === 'admin' || (Array.isArray(p.badges) && p.badges.some(b => String(b).toLowerCase() === 'admin')));
  }

  function fallbackEntries() {
    const w = window.WORLD_DATA || [];
    const pick = (name, img, year, order) => {
      const row = w.find(p => p.name.toLowerCase() === name.toLowerCase());
      return {
        id: 'demo-' + name,
        year,
        nickname: name,
        real_name: '',
        avatar_url: row && row.avatar ? row.avatar : '',
        image_url: img,
        sort_order: order,
        local: true,
      };
    };
    return [
      pick('NiceGouda', 'img/hall/six-1.jpg', 2025, 1),
      pick('Ghhhosto', 'img/hall/six-2.jpg', 2025, 2),
      pick('Nikko', 'img/hall/six-3.jpg', 2025, 3),
    ];
  }

  function storagePath(url) {
    const m = String(url || '').match(/\/hof-images\/([^?]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function render() {
    if (!entries.length) {
      yearsBox.innerHTML = `<p class="hf-empty">${esc(t('hf_empty'))}</p>`;
      return;
    }
    const byYear = new Map();
    entries.forEach(e => {
      if (!byYear.has(e.year)) byYear.set(e.year, []);
      byYear.get(e.year).push(e);
    });
    const years = [...byYear.keys()].sort((a, b) => b - a);

    yearsBox.innerHTML = years.map((year, yi) => {
      const list = byYear.get(year).slice().sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0) || a.nickname.localeCompare(b.nickname));
      const strips = list.map((e, i) => {
        const pos = list.length === 1 ? '50% 25%' : (i === 0 ? '10% 25%' : (i === list.length - 1 ? '90% 25%' : '50% 25%'));
        const ava = e.avatar_url
          ? `<div class="hf-avatar"><img src="${esc(e.avatar_url)}" alt="" loading="lazy"></div>`
          : `<div class="hf-avatar">${esc(e.nickname.charAt(0).toUpperCase())}</div>`;
        return `<article class="hf-strip" data-id="${esc(e.id)}" tabindex="0" style="--img:url('${esc(e.image_url)}');--pos:${pos}">
          ${ava}
          <div class="hf-strip-media">
            <div class="hf-strip-blur"></div>
            <div class="hf-strip-bg"></div>
          </div>
          <div class="hf-shade"></div>
          <div class="hf-info">
            <b class="hf-nick">${esc(e.nickname)}</b>
            ${e.real_name ? `<span class="hf-real">${esc(e.real_name)}</span>` : ''}
          </div>
        </article>`;
      }).join('');
      const editBtn = isAdmin ? `<button type="button" class="hf-edit-year" data-edit-year="${year}">${esc(t('hf_edit_year'))}</button>` : '';
      return `<section class="hf-year" style="--i:${Math.min(yi, 6)}">
        <div class="hf-row">${strips}</div>
        <div class="hf-year-foot">
          <span class="hf-year-num">${year}</span>
          <div class="hf-year-names"><span>${list.map(e => `<i class="hf-foot-nick" data-nick-for="${esc(e.id)}">${esc(e.nickname.toUpperCase())}</i>`).join(' / ')}</span></div>
          ${editBtn}
        </div>
      </section>`;
    }).join('');

    yearsBox.querySelectorAll('[data-edit-year]').forEach(b => b.addEventListener('click', () => openYearEditor(parseInt(b.dataset.editYear, 10))));
    yearsBox.querySelectorAll('.hf-strip').forEach(s => {
      const open = () => {
        const entry = entries.find(x => x.id === s.dataset.id);
        if (entry) openProfileStub(entry);
      };
      const footNick = yearsBox.querySelector(`[data-nick-for="${s.dataset.id}"]`);
      const syncNick = (on) => { if (footNick) footNick.classList.toggle('active', on); };
      s.addEventListener('mouseenter', () => syncNick(true));
      s.addEventListener('mouseleave', () => syncNick(false));
      s.addEventListener('focus', () => syncNick(true));
      s.addEventListener('blur', () => syncNick(false));
      s.addEventListener('click', open);
      s.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); open(); } });
    });
  }

  function openProfileStub(e) {
    profileModal.innerHTML = `
      <div class="hf-modal-head">
        <h2>${esc(e.nickname)} · ${e.year}</h2>
        <button type="button" class="hf-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <div class="hf-soon">${esc(t('hf_soon_profile'))}</div>`;
    profileModal.querySelector('.hf-modal-close').addEventListener('click', () => profileModal.close());
    profileModal.showModal();
  }

  function blankSlot() {
    return { nickname: '', real_name: '', avatar_url: '', image_url: '', avatar_file: null, image_file: null, avatar_preview: '', image_preview: '' };
  }

  function renderSlots() {
    const box = adminModal.querySelector('#hf-slots');
    if (!box) return;
    box.innerHTML = draftSlots.map((s, i) => `
      <div class="hf-slot" data-slot="${i}">
        <div class="hf-slot-head"><b>${esc(t('hf_player_n'))} ${i + 1}</b></div>
        <div class="hf-slot-grid">
          <div class="hf-slot-fields">
            <label class="hf-field"><span>${esc(t('hf_nick'))} *</span><input type="text" data-k="nickname" maxlength="40" value="${esc(s.nickname)}" required></label>
            <label class="hf-field"><span>${esc(t('hf_realname'))}</span><input type="text" data-k="real_name" maxlength="60" value="${esc(s.real_name || '')}"></label>
          </div>
          <div class="hf-slot-media">
            <label class="hf-media-pick">
              <span class="hf-media-ava">${s.avatar_preview ? `<img src="${esc(s.avatar_preview)}" alt="">` : (s.avatar_url ? `<img src="${esc(s.avatar_url)}" alt="">` : esc((s.nickname || '?').charAt(0).toUpperCase()))}</span>
              <span class="hf-media-lbl">${esc(t('hf_avatar'))}</span>
              <input type="file" data-f="avatar_file" accept="image/*">
            </label>
            <label class="hf-media-pick banner">
              <span class="hf-media-ban">${(s.image_preview || s.image_url) ? `<img src="${esc(s.image_preview || s.image_url)}" alt="">` : '+'}</span>
              <span class="hf-media-lbl">${esc(t('hf_banner'))} *</span>
              <input type="file" data-f="image_file" accept="image/*">
            </label>
          </div>
        </div>
      </div>`).join('');

    box.querySelectorAll('.hf-slot').forEach(slotEl => {
      const idx = Number(slotEl.dataset.slot);
      slotEl.querySelectorAll('input[data-k]').forEach(inp => inp.addEventListener('input', () => { draftSlots[idx][inp.dataset.k] = inp.value; }));
      slotEl.querySelectorAll('input[data-f]').forEach(inp => inp.addEventListener('change', () => {
        const file = inp.files[0];
        if (!file) return;
        const key = inp.dataset.f;
        if (draftSlots[idx][key === 'avatar_file' ? 'avatar_preview' : 'image_preview']) URL.revokeObjectURL(draftSlots[idx][key === 'avatar_file' ? 'avatar_preview' : 'image_preview']);
        draftSlots[idx][key] = file;
        const url = URL.createObjectURL(file);
        if (key === 'avatar_file') draftSlots[idx].avatar_preview = url;
        else draftSlots[idx].image_preview = url;
        renderSlots();
      }));
    });
  }

  function openYearEditor(year = null) {
    if (!dbReady) { alert(t('hf_need_v7')); return; }
    editingYear = year;
    const existing = year ? entries.filter(e => e.year === year).sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0)) : [];
    draftSlots = existing.length ? existing.map(e => ({ ...e, avatar_file: null, image_file: null, avatar_preview: '', image_preview: '' })) : [blankSlot(), blankSlot(), blankSlot()];

    adminModal.innerHTML = `
      <div class="hf-modal-head">
        <h2>${esc(year ? t('hf_edit_year') : t('hf_add_year'))}</h2>
        <button type="button" class="hf-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <div class="hf-modal-body">
        <div class="hf-editor-bar">
          <label class="hf-field year"><span>${esc(t('hf_year'))} *</span><input type="number" id="hf-year-input" min="2010" max="2100" value="${year || new Date().getFullYear()}" required></label>
          <div class="hf-field">
            <span>${esc(t('hf_players_count'))}</span>
            <div class="hf-stepper">
              <button type="button" id="hf-minus" aria-label="−">−</button>
              <b id="hf-count">${draftSlots.length}</b>
              <button type="button" id="hf-plus" aria-label="+">+</button>
            </div>
          </div>
        </div>
        <div class="hf-slots" id="hf-slots"></div>
        <p class="hf-form-msg" id="hf-form-msg"></p>
        <div class="hf-form-actions">
          ${year ? `<button type="button" class="hf-danger" id="hf-del-year">${esc(t('hf_delete_year'))}</button>` : ''}
          <span style="flex:1"></span>
          <button type="button" class="hf-cancel" id="hf-cancel-btn">${esc(t('fl_cancel'))}</button>
          <button type="button" class="hf-submit" id="hf-save-year">${esc(t('g_save'))}</button>
        </div>
      </div>`;

    renderSlots();
    const syncCount = () => { adminModal.querySelector('#hf-count').textContent = draftSlots.length; };
    adminModal.querySelector('#hf-minus').addEventListener('click', () => { if (draftSlots.length > 1) { draftSlots.pop(); syncCount(); renderSlots(); } });
    adminModal.querySelector('#hf-plus').addEventListener('click', () => { if (draftSlots.length < 6) { draftSlots.push(blankSlot()); syncCount(); renderSlots(); } });
    adminModal.querySelector('.hf-modal-close').addEventListener('click', () => adminModal.close());
    adminModal.querySelector('#hf-cancel-btn').addEventListener('click', () => adminModal.close());
    adminModal.querySelector('#hf-save-year').addEventListener('click', saveYear);
    const delYearBtn = adminModal.querySelector('#hf-del-year');
    if (delYearBtn) delYearBtn.addEventListener('click', () => deleteYear(year));
    adminModal.showModal();
  }

  async function uploadImg(file) {
    if (!file) return '';
    if (file.size > 52428800) throw new Error(t('fl_too_big'));
    const safe = file.name.replace(/[^a-zA-Z0-9._-]+/g, '_');
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${safe}`;
    const up = await sb.storage.from('hof-images').upload(path, file, { upsert: false });
    if (up.error) throw new Error(up.error.message);
    return sb.storage.from('hof-images').getPublicUrl(path).data.publicUrl;
  }

  async function explainError(err) {
    const m = (err && err.message) || String(err);
    if (!/row-level security|42501/i.test(m)) return m;
    try {
      const chk = await sb.rpc('ln_is_admin');
      if (!chk.error && chk.data === false) return t('hf_no_admin_db');
    } catch (e) {}
    return `${m} · ${t('hf_need_v7')}`;
  }

  async function saveYear() {
    const msg = adminModal.querySelector('#hf-form-msg');
    const btn = adminModal.querySelector('#hf-save-year');
    const year = parseInt(adminModal.querySelector('#hf-year-input').value, 10);
    if (!year || year < 2010 || year > 2100) { msg.textContent = t('hf_year'); return; }
    for (let i = 0; i < draftSlots.length; i++) {
      const s = draftSlots[i];
      if (!s.nickname.trim()) { msg.textContent = `${t('hf_player_n')} ${i + 1}: ${t('hf_nick')}`; return; }
      if (!s.image_file && !s.image_url) { msg.textContent = `${t('hf_player_n')} ${i + 1}: ${t('hf_banner')}`; return; }
    }
    btn.disabled = true;
    msg.textContent = t('g_saving');
    try {
      const rows = [];
      for (let i = 0; i < draftSlots.length; i++) {
        const s = draftSlots[i];
        const avatarUrl = s.avatar_file ? await uploadImg(s.avatar_file) : (s.avatar_url || null);
        const imageUrl = s.image_file ? await uploadImg(s.image_file) : s.image_url;
        rows.push({
          year,
          nickname: s.nickname.trim(),
          real_name: (s.real_name || '').trim() || null,
          avatar_url: avatarUrl,
          image_url: imageUrl,
          sort_order: i,
          created_by: (window.LNAuth.session() || {}).user?.id || null,
        });
      }
      const oldPaths = entries.filter(e => e.year === year).flatMap(e => [storagePath(e.image_url), storagePath(e.avatar_url)]).filter(Boolean);
      const del = await sb.from('hof_entries').delete().eq('year', year);
      if (del.error) throw del.error;
      const ins = await sb.from('hof_entries').insert(rows);
      if (ins.error) throw ins.error;
      const kept = new Set(rows.flatMap(r => [storagePath(r.image_url), storagePath(r.avatar_url)]).filter(Boolean));
      const stale = oldPaths.filter(p => !kept.has(p));
      if (stale.length) await sb.storage.from('hof-images').remove(stale);
      adminModal.close();
      await loadEntries();
    } catch (err) {
      msg.textContent = t('err') + await explainError(err);
      btn.disabled = false;
    }
  }

  async function deleteYear(year) {
    if (!confirm(t('hf_delete_year_confirm'))) return;
    const old = entries.filter(e => e.year === year);
    const del = await sb.from('hof_entries').delete().eq('year', year);
    if (del.error) { alert(t('err') + await explainError(del.error)); return; }
    const paths = old.flatMap(e => [storagePath(e.image_url), storagePath(e.avatar_url)]).filter(Boolean);
    if (paths.length) await sb.storage.from('hof-images').remove(paths);
    adminModal.close();
    await loadEntries();
  }

  async function loadEntries() {
    if (!pub) return;
    try {
      const r = await pub.from('hof_entries').select('*').order('year', { ascending: false }).order('sort_order', { ascending: true }).order('created_at', { ascending: true });
      if (r.error) {
        dbReady = false;
        if (!entries.length) entries = fallbackEntries();
      } else {
        dbReady = true;
        const next = r.data || [];
        const changed = JSON.stringify(next) !== JSON.stringify(entries);
        entries = next;
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch (e) {}
        if (!changed) { render(); return; }
      }
    } catch (e) {
      dbReady = false;
      if (!entries.length) entries = fallbackEntries();
    }
    render();
  }

  function renderHistory() {
    const box = document.getElementById('hof-events');
    const events = (window.DATA && window.DATA.hall && window.DATA.hall.events) || [];
    const l = lang();
    box.innerHTML = events.map(e => `<article class="event"><span class="event-date">${esc(e.date || '')}</span><div class="event-card"><h3>${esc(getLangVal(e.title, l))}</h3><p>${esc(getLangVal(e.text, l))}</p></div></article>`).join('');
  }

  const hist = document.getElementById('hof-hist');
  const histBtn = document.getElementById('hof-hist-btn');
  histBtn.addEventListener('click', () => {
    const on = !hist.classList.contains('open');
    hist.classList.toggle('open', on);
    histBtn.setAttribute('aria-expanded', on);
  });

  adminModal.addEventListener('click', (e) => { if (e.target === adminModal) adminModal.close(); });
  profileModal.addEventListener('click', (e) => { if (e.target === profileModal) profileModal.close(); });
  addBtn.addEventListener('click', () => openYearEditor());
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(() => { render(); renderHistory(); }, 80); });

  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (Array.isArray(c)) entries = c;
  } catch (e) {}
  if (!entries.length) entries = fallbackEntries();
  render();
  renderHistory();

  if (window.LNAuth) {
    window.LNAuth.ready.then((client) => {
      sb = client;
      pub = (window.LNAuth.publicSb && window.LNAuth.publicSb()) || client;
      isAdmin = isAdminRow(window.LNAuth.profile() || window.LNAuth.profileCache());
      addBtn.hidden = !isAdmin;
      loadEntries();
    });
    window.LNAuth.onChange(() => {
      const nextAdmin = isAdminRow(window.LNAuth.profile() || (window.LNAuth.session()?.__cached ? window.LNAuth.profileCache() : null));
      addBtn.hidden = !nextAdmin;
      if (nextAdmin !== isAdmin) { isAdmin = nextAdmin; render(); }
    });
  }
})();
