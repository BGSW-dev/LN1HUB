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
          <div class="hf-strip-bg"><div class="hf-strip-blur"></div></div>
          <div class="hf-shade"></div>
          ${isAdmin && !e.local ? `<button type="button" class="hf-del" data-del="${esc(e.id)}" aria-label="Delete">×</button>` : ''}
          <div class="hf-info">
            <b class="hf-nick">${esc(e.nickname)}</b>
            ${e.real_name ? `<span class="hf-real">${esc(e.real_name)}</span>` : ''}
          </div>
        </article>`;
      }).join('');
      return `<section class="hf-year" style="--i:${Math.min(yi, 6)}">
        <div class="hf-row">${strips}</div>
        <div class="hf-year-foot">
          <span class="hf-year-num">${year}</span>
          <div class="hf-year-names"><span>${list.map(e => esc(e.nickname.toUpperCase())).join(' &nbsp;/&nbsp; ')}</span></div>
        </div>
      </section>`;
    }).join('');

    yearsBox.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteEntry(b.dataset.del);
    }));
    yearsBox.querySelectorAll('.hf-strip').forEach(s => {
      const open = () => {
        const entry = entries.find(x => x.id === s.dataset.id);
        if (entry) openProfileStub(entry);
      };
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

  async function uploadImg(file) {
    if (!file) return '';
    if (file.size > 52428800) throw new Error(t('fl_too_big'));
    const safe = file.name.replace(/[^a-zA-Z0-9._-]+/g, '_');
    const path = `${Date.now()}-${safe}`;
    const up = await sb.storage.from('hof-images').upload(path, file, { upsert: false });
    if (up.error) throw new Error(up.error.message);
    return sb.storage.from('hof-images').getPublicUrl(path).data.publicUrl;
  }

  function openAdminModal() {
    if (!dbReady) { alert(t('hf_need_v7')); return; }
    adminModal.innerHTML = `
      <div class="hf-modal-head">
        <h2>${esc(t('hf_add'))}</h2>
        <button type="button" class="hf-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <form class="hf-modal-body" id="hf-form">
        <div class="hf-row2">
          <label class="hf-field"><span>${esc(t('hf_year'))} *</span><input type="number" name="year" min="2010" max="2100" value="${new Date().getFullYear()}" required></label>
          <label class="hf-field"><span>${esc(t('hf_order'))}</span><input type="number" name="sort_order" value="0"></label>
        </div>
        <label class="hf-field"><span>${esc(t('hf_nick'))} *</span><input type="text" name="nickname" maxlength="40" required></label>
        <label class="hf-field"><span>${esc(t('hf_realname'))}</span><input type="text" name="real_name" maxlength="60"></label>
        <label class="hf-file"><b>${esc(t('hf_avatar'))}</b><span>${esc(t('hf_choose_img'))}</span><input type="file" name="avatar_file" accept="image/*"></label>
        <label class="hf-field"><span>Avatar URL</span><input type="url" name="avatar_url" placeholder="https://..."></label>
        <label class="hf-file"><b>${esc(t('hf_image'))}</b><span>${esc(t('hf_choose_img'))}</span><input type="file" name="image_file" accept="image/*" required></label>
        <label class="hf-field"><span>Image URL</span><input type="url" name="image_url" placeholder="https://..."></label>
        <p class="hf-form-msg" id="hf-form-msg"></p>
        <div class="hf-form-actions">
          <button type="button" class="hf-cancel" id="hf-cancel-btn">${esc(t('fl_cancel'))}</button>
          <button type="submit" class="hf-submit" id="hf-submit-btn">${esc(t('g_save'))}</button>
        </div>
      </form>`;
    adminModal.querySelector('.hf-modal-close').addEventListener('click', () => adminModal.close());
    adminModal.querySelector('#hf-cancel-btn').addEventListener('click', () => adminModal.close());
    adminModal.querySelector('#hf-form').addEventListener('submit', saveEntry);
    adminModal.showModal();
  }

  async function saveEntry(e) {
    e.preventDefault();
    const form = e.target;
    const msg = adminModal.querySelector('#hf-form-msg');
    const submit = adminModal.querySelector('#hf-submit-btn');
    submit.disabled = true;
    msg.textContent = t('g_saving');
    try {
      const avFile = form.avatar_file.files[0];
      const imgFile = form.image_file.files[0];
      const avatarUrl = avFile ? await uploadImg(avFile) : (form.avatar_url.value.trim() || null);
      const imageUrl = imgFile ? await uploadImg(imgFile) : form.image_url.value.trim();
      if (!imageUrl) throw new Error(t('hf_image'));
      const ins = await sb.from('hof_entries').insert({
        year: parseInt(form.year.value, 10),
        nickname: form.nickname.value.trim(),
        real_name: form.real_name.value.trim() || null,
        avatar_url: avatarUrl,
        image_url: imageUrl,
        sort_order: parseInt(form.sort_order.value, 10) || 0,
        created_by: (window.LNAuth.session() || {}).user?.id || null,
      });
      if (ins.error) throw new Error(ins.error.message);
      adminModal.close();
      await loadEntries();
    } catch (err) {
      msg.textContent = t('err') + (err.message || err);
      submit.disabled = false;
    }
  }

  async function deleteEntry(id) {
    const entry = entries.find(x => x.id === id);
    if (!entry || !confirm(t('fl_delete_confirm'))) return;
    const del = await sb.from('hof_entries').delete().eq('id', id);
    if (del.error) { alert(del.error.message); return; }
    const paths = [storagePath(entry.image_url), storagePath(entry.avatar_url)].filter(Boolean);
    if (paths.length) await sb.storage.from('hof-images').remove(paths);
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
  addBtn.addEventListener('click', openAdminModal);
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
