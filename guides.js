(function () {
  const root = document.getElementById('gd-root');
  if (!root) return;

  const CATS = ['full_game', 'il', 'other'];
  const CAT_KEYS = { full_game: 'g_full_game', il: 'g_ils', other: 'g_other' };
  const LEVELS = ['The Prison', 'The Lair', 'The Kitchen', 'The Guest Hall', "The Lady's Quarters"];
  const { esc, getLangVal, videoEmbed } = window.LNShared;
  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');

  let sb = null;
  let pub = null;
  let allGuides = [];
  let activeCat = 'full_game';
  let activeLevel = LEVELS[0];
  let isAdmin = false;
  let dbReady = true;
  let firstRender = true;
  const CACHE_KEY = 'ln_guides_cache_v1';

  const tabsBox = document.getElementById('gd-tabs');
  const subBox = document.getElementById('gd-subtabs');
  const grid = document.getElementById('gd-grid');
  const addBtn = document.getElementById('gd-add-btn');
  const modal = document.getElementById('gd-modal');

  function ytThumb(url) {
    if (!url) return '';
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^(www\.|m\.)/, '');
      let id = '';
      if (host === 'youtu.be') id = u.pathname.slice(1);
      else if (host === 'youtube.com') {
        if (u.pathname === '/watch') id = u.searchParams.get('v') || '';
        else if (['embed', 'shorts', 'live', 'v'].includes(u.pathname.split('/')[1])) id = u.pathname.split('/')[2] || '';
      }
      return /^[\w-]{11}$/.test(id) ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
    } catch (e) { return ''; }
  }

  function coverOf(g) {
    if (g.image_url && /^https:\/\//i.test(g.image_url)) return g.image_url;
    return ytThumb(g.video_url);
  }

  function isAdminRow(p) {
    return !!p && (String(p.role || '').toLowerCase() === 'admin' || (Array.isArray(p.badges) && p.badges.some(b => String(b).toLowerCase() === 'admin')));
  }

  function fallbackGuides() {
    return ((window.DATA && window.DATA.guides) || []).map(g => ({
      id: g.slug,
      title: g.title,
      description: g.description,
      category: 'other',
      level: null,
      video_url: g.video || '',
      image_url: '',
      local: true,
    }));
  }

  function renderTabs() {
    tabsBox.innerHTML = CATS.map(c => `<button type="button" role="tab" class="gd-tab${activeCat === c ? ' active' : ''}" data-cat="${c}" aria-selected="${activeCat === c}">${esc(t(CAT_KEYS[c]))}</button>`).join('');
    tabsBox.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => {
      activeCat = b.dataset.cat;
      renderTabs();
      renderSubtabs();
      renderGrid();
    }));
  }

  function renderSubtabs() {
    subBox.hidden = activeCat !== 'il';
    if (activeCat !== 'il') return;
    subBox.innerHTML = LEVELS.map(lvl => {
      const count = allGuides.filter(g => g.category === 'il' && g.level === lvl).length;
      return `<button type="button" role="tab" class="gd-subtab${activeLevel === lvl ? ' active' : ''}" data-level="${esc(lvl)}">${esc(lvl)} · ${count}</button>`;
    }).join('');
    subBox.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
      activeLevel = b.dataset.level;
      renderSubtabs();
      renderGrid();
    }));
  }

  function renderGrid() {
    const l = lang();
    const list = allGuides.filter(g => activeCat === 'il' ? (g.category === 'il' && g.level === activeLevel) : g.category === activeCat);
    if (!list.length) {
      grid.innerHTML = `<p class="gd-empty">${esc(t('g_empty'))}</p>`;
      firstRender = false;
      return;
    }
    const playSvg = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    grid.innerHTML = list.map((g, i) => {
      const cover = coverOf(g);
      const emb = videoEmbed(g.video_url);
      const style = firstRender ? ` style="--i:${Math.min(i, 10)}"` : ' style="animation:none"';
      return `<article class="gd-card"${style} data-open="${esc(g.id)}">
        ${isAdmin && !g.local ? `<button type="button" class="gd-del" data-del="${esc(g.id)}" aria-label="Delete">×</button>` : ''}
        <div class="gd-cover">
          ${cover ? `<img src="${esc(cover)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ''}
          ${g.category === 'il' && g.level ? `<span class="gd-badge">${esc(g.level)}</span>` : ''}
          ${emb ? `<span class="gd-play">${playSvg}</span>` : ''}
        </div>
        <div class="gd-card-body">
          <h3 class="gd-card-title">${esc(getLangVal(g.title, l))}</h3>
          ${g.author ? `<p class="gd-card-author">${esc(t('g_by'))} ${esc(g.author)}</p>` : ''}
          ${getLangVal(g.description, l) ? `<p class="gd-card-desc">${esc(getLangVal(g.description, l))}</p>` : ''}
        </div>
      </article>`;
    }).join('');
    grid.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); deleteGuide(b.dataset.del); }));
    grid.querySelectorAll('[data-open]').forEach(c => c.addEventListener('click', () => {
      const g = allGuides.find(x => x.id === c.dataset.open);
      if (g) openGuide(g);
    }));
    firstRender = false;
  }

  function openGuide(g) {
    const l = lang();
    const title = getLangVal(g.title, l);
    const emb = videoEmbed(g.video_url);
    modal.className = 'gd-modal' + (emb ? ' video' : '');
    modal.innerHTML = `
      <div class="gd-modal-head">
        <h2>${esc(title)}</h2>
        <button type="button" class="gd-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      ${emb ? `<div class="gd-player"><iframe src="${esc(emb)}" allowfullscreen allow="fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>` : ''}
      <div class="gd-video-foot">
        <a class="gd-ext-link" href="${esc(g.video_url)}" target="_blank" rel="noopener">${esc(t('g_watch'))} ↗</a>
      </div>`;
    modal.querySelector('.gd-modal-close').addEventListener('click', () => modal.close());
    modal.showModal();
  }

  function openAddModal() {
    if (!dbReady) { alert(t('g_need_v5')); return; }
    modal.className = 'gd-modal';
    modal.innerHTML = `
      <div class="gd-modal-head">
        <h2>${esc(t('g_upload_title'))}</h2>
        <button type="button" class="gd-modal-close" aria-label="${esc(t('fl_cancel'))}">×</button>
      </div>
      <form class="gd-modal-body" id="gd-form">
        <div class="gd-row">
          <label class="gd-field"><span>${esc(t('fl_title_ru'))} *</span><input type="text" name="title_ru" maxlength="100" required></label>
          <label class="gd-field"><span>${esc(t('fl_title_en'))}</span><input type="text" name="title_en" maxlength="100"></label>
        </div>
        <div class="gd-row">
          <label class="gd-field"><span>${esc(t('fl_desc_ru'))}</span><input type="text" name="desc_ru" maxlength="200"></label>
          <label class="gd-field"><span>${esc(t('fl_desc_en'))}</span><input type="text" name="desc_en" maxlength="200"></label>
        </div>
        <div class="gd-row">
          <label class="gd-field"><span>${esc(t('fl_category'))} *</span>
            <select name="category">${CATS.map(c => `<option value="${c}">${esc(t(CAT_KEYS[c]))}</option>`).join('')}</select>
          </label>
          <label class="gd-field" id="gd-level-field" hidden><span>${esc(t('g_level'))} *</span>
            <select name="level">${LEVELS.map(lvl => `<option value="${esc(lvl)}">${esc(lvl)}</option>`).join('')}</select>
          </label>
        </div>
        <label class="gd-field"><span>${esc(t('g_author'))}</span><input type="text" name="author" maxlength="48" placeholder="Nikko"></label>
        <label class="gd-field"><span>${esc(t('g_video_url'))} *</span><input type="url" name="video_url" placeholder="https://..." required></label>
        <label class="gd-field"><span>${esc(t('g_image_url'))}</span><input type="url" name="image_url" placeholder="https://..."><p class="gd-hint">${esc(t('g_image_hint'))}</p></label>
        <p class="gd-form-msg" id="gd-form-msg"></p>
        <div class="gd-form-actions">
          <button type="button" class="gd-cancel" id="gd-cancel-btn">${esc(t('fl_cancel'))}</button>
          <button type="submit" class="gd-submit" id="gd-submit-btn">${esc(t('g_save'))}</button>
        </div>
      </form>`;
    const form = modal.querySelector('#gd-form');
    const catSel = form.elements.category;
    const lvlField = modal.querySelector('#gd-level-field');
    catSel.addEventListener('change', () => { lvlField.hidden = catSel.value !== 'il'; });
    modal.querySelector('.gd-modal-close').addEventListener('click', () => modal.close());
    modal.querySelector('#gd-cancel-btn').addEventListener('click', () => modal.close());
    form.addEventListener('submit', saveGuide);
    modal.showModal();
  }

  async function saveGuide(e) {
    e.preventDefault();
    const form = e.target;
    const msg = modal.querySelector('#gd-form-msg');
    const submit = modal.querySelector('#gd-submit-btn');
    const videoUrl = form.video_url.value.trim();
    const imageUrl = form.image_url.value.trim();
    if (!videoEmbed(videoUrl)) { msg.textContent = t('g_bad_url'); return; }
    if (imageUrl && !/^https:\/\//i.test(imageUrl)) { msg.textContent = t('https'); return; }
    submit.disabled = true;
    msg.textContent = t('g_saving');
    const titleRu = form.title_ru.value.trim();
    const titleEn = form.title_en.value.trim() || titleRu;
    const descRu = form.desc_ru.value.trim();
    const descEn = form.desc_en.value.trim() || descRu;
    const category = form.category.value;
    const ins = await sb.from('guides').insert({
      title: { ru: titleRu, en: titleEn },
      description: { ru: descRu, en: descEn },
      category,
      level: category === 'il' ? form.level.value : null,
      video_url: videoUrl,
      image_url: imageUrl || null,
      author: form.author.value.trim() || null,
      created_by: (window.LNAuth.session() || {}).user?.id || null,
    });
    if (ins.error) {
      msg.textContent = t('err') + ins.error.message;
      submit.disabled = false;
      return;
    }
    modal.close();
    await loadGuides();
  }

  async function deleteGuide(id) {
    if (!confirm(t('fl_delete_confirm'))) return;
    const del = await sb.from('guides').delete().eq('id', id);
    if (del.error) { alert(del.error.message); return; }
    await loadGuides();
  }

  async function loadGuides() {
    if (!pub) return;
    try {
      const r = await pub.from('guides').select('*').order('created_at', { ascending: false });
      if (r.error) {
        dbReady = false;
        if (!allGuides.length) allGuides = fallbackGuides();
      } else {
        dbReady = true;
        const next = r.data || [];
        const changed = JSON.stringify(next) !== JSON.stringify(allGuides);
        allGuides = next;
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch (e) {}
        if (!changed) { renderTabs(); renderSubtabs(); return; }
      }
    } catch (e) {
      dbReady = false;
      if (!allGuides.length) allGuides = fallbackGuides();
    }
    renderTabs();
    renderSubtabs();
    renderGrid();
  }

  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  addBtn.addEventListener('click', openAddModal);
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(() => { renderTabs(); renderSubtabs(); renderGrid(); }, 80); });

  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (Array.isArray(c) && c.length) { allGuides = c; firstRender = false; }
  } catch (e) {}

  renderTabs();
  renderSubtabs();
  renderGrid();

  if (window.LNAuth) {
    window.LNAuth.ready.then((client) => {
      sb = client;
      pub = (window.LNAuth.publicSb && window.LNAuth.publicSb()) || client;
      isAdmin = isAdminRow(window.LNAuth.profile() || window.LNAuth.profileCache());
      addBtn.hidden = !isAdmin;
      loadGuides();
    });
    window.LNAuth.onChange(() => {
      const nextAdmin = isAdminRow(window.LNAuth.profile() || (window.LNAuth.session()?.__cached ? window.LNAuth.profileCache() : null));
      addBtn.hidden = !nextAdmin;
      if (nextAdmin !== isAdmin) { isAdmin = nextAdmin; renderGrid(); }
    });
  }
})();
