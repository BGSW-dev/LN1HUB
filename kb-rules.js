(function () {
  const openBtn = document.getElementById('kb-rules-open');
  if (!openBtn) return;

  const L = {
    ru: {
      title: 'Speedrun.com Rules', global: 'Правила игры', ils: 'ILs',
      edit: 'Редактировать', save: 'Сохранить', cancel: 'Отмена', close: 'Закрыть',
      saved: 'Сохранено ✓', err: 'Ошибка: ', migration: 'Примените supabase_migration_v12.sql в Supabase.',
      empty: 'Текст пока не заполнен.', adminOnly: 'Нет прав на изменение',
    },
    en: {
      title: 'Speedrun.com Rules', global: 'Game rules', ils: 'ILs',
      edit: 'Edit', save: 'Save', cancel: 'Cancel', close: 'Close',
      saved: 'Saved ✓', err: 'Error: ', migration: 'Apply supabase_migration_v12.sql in Supabase.',
      empty: 'Nothing written yet.', adminOnly: 'No permission to edit',
    },
  };

  const DEFAULTS = {
    global: `All submissions must include game audio

The Milliseconds on your Livesplit timer are the Tenths and Hundreth's places! XX:XX.42 = 420 milliseconds, not 042 milliseconds! Please enter these correctly.

-PC Runs are timed without loads using the autosplitter available in Livesplit. Even if you do not remove loads, you should submit your time as "Without Loads" to ensure it is ranked correctly.
-Both time without loads and real time must be visible (pc only)
-Console Runs are timed RTA
-Time must include milliseconds

In the event that a specific category's rules contradict these overall rules, the specific category's rules take precedence.

Use of keyboard macros, multi-way keybinds or any other form of automating aspects of gameplay is CHEATING. Submissions found to have used these, or other techniques to achieve performance that a runner could not otherwise achieve by their own merit will be removed, and the runner will be blacklisted from the community.

You may not:

Externally modify game files in any way. This includes changing .ini files to modify game controls in a way the game does not normally allow (i.e. binding scroll wheel to jump).
Deliberately modify your in-game frame rate using any method. (I.e. setting your steam settings so the game runs at 9001fps and you can walk through walls).
Deliberately exit the game for any reason.
Pause the game for more then 30 seconds at a time or 1 minute total over the course of your run. (If your pauses exceed these limits or if you pause more than twice over the course of your run, your run may be invalidated at the verifiers discretion) Pausing for checkpoint reset (and only for checkpoint reset) are excluded.
exit the game within runs.
Perform any other action or manipulation that is generally considered to be disallowed by the general speedrunning community and is not explicitly allowed by the rules of the category you are running. If in doubt, ask.`,
    ils: `1) Время начинается с выбора нужной главы в меню выборе глав.
2) Время заканчивается на первом полностью черном кадре в конце главы.`,
  };

  const lang = () => (typeof currentLang === 'function' ? currentLang() : 'ru');
  const tr = (k) => (L[lang()] || L.ru)[k];
  const esc = (s) => window.LNShared.esc(s);

  const data = Object.assign({}, DEFAULTS);
  let tab = 'global';
  let editing = false;
  let status = '';
  let statusBad = false;
  let modal = null;
  let sb = null;
  let pub = null;
  let isAdmin = false;

  function isAdminRow(p) {
    return !!p && (String(p.role || '').toLowerCase() === 'admin'
      || (Array.isArray(p.badges) && p.badges.some((b) => String(b).toLowerCase() === 'admin')));
  }

  function renderText(text) {
    const lines = String(text || '').split(/\r?\n/);
    let html = '';
    let inList = false;
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      const bullet = /^[-•]\s*/.test(line);
      const body = bullet ? line.replace(/^[-•]\s*/, '') : line;
      if (bullet) {
        if (!inList) { html += '<ul class="kb-rules-list">'; inList = true; }
        html += `<li>${esc(body)}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p>${esc(body)}</p>`;
      }
    }
    if (inList) html += '</ul>';
    return html || `<p class="kb-rules-empty">${esc(tr('empty'))}</p>`;
  }


  function render() {
    if (!modal) return;
    const head = modal.querySelector('.kb-rules-head h2');
    if (head) head.textContent = tr('title');
    const editBtn = modal.querySelector('#kb-rules-edit');
    if (editBtn) {
      editBtn.hidden = !isAdmin;
      editBtn.textContent = editing ? tr('cancel') : tr('edit');
    }
    modal.querySelectorAll('[data-tab]').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
      b.textContent = tr(b.dataset.tab);
    });
    const body = modal.querySelector('#kb-rules-body');
    if (!body) return;

    const statusEl = modal.querySelector('#kb-rules-status');
    if (statusEl) {
      statusEl.textContent = status;
      statusEl.classList.toggle('err', statusBad);
    }

    if (editing) {
      body.innerHTML = `<div class="kb-rules-editor">
        <textarea id="kb-rules-text" spellcheck="false"></textarea>
        <div class="kb-rules-editor-actions">
          <button type="button" class="kb-rules-btn" id="kb-rules-save">${esc(tr('save'))}</button>
          <button type="button" class="kb-rules-btn ghost" id="kb-rules-cancel">${esc(tr('cancel'))}</button>
        </div>
      </div>`;
      const ta = body.querySelector('#kb-rules-text');
      ta.value = data[tab] || '';
      body.querySelector('#kb-rules-cancel').addEventListener('click', () => { editing = false; status = ''; render(); });
      body.querySelector('#kb-rules-save').addEventListener('click', () => save(ta.value));
      return;
    }

    body.innerHTML = renderText(data[tab]);
  }

  async function save(text) {
    if (!isAdmin) { status = tr('adminOnly'); statusBad = true; render(); return; }
    if (!sb) { status = tr('err') + 'supabase'; statusBad = true; render(); return; }
    const payload = { id: tab, body: String(text || ''), updated_at: new Date().toISOString() };
    const sess = window.LNAuth && window.LNAuth.session ? window.LNAuth.session() : null;
    if (sess && sess.user) payload.updated_by = sess.user.id;
    let res;
    try { res = await sb.from('kb_rules').upsert(payload); } catch (e) { res = { error: e }; }
    if (res && res.error) {
      const msg = String(res.error.message || res.error);
      status = tr('err') + msg + (/relation|does not exist|schema|column/i.test(msg) ? ' · ' + tr('migration') : '');
      statusBad = true;
      render();
      return;
    }
    data[tab] = String(text || '');
    editing = false;
    statusBad = false;
    status = tr('saved');
    render();
  }

  async function load() {
    if (!pub) return;
    try {
      const { data: rows, error } = await pub.from('kb_rules').select('id,body');
      if (error || !Array.isArray(rows)) return;
      rows.forEach((row) => {
        if (row && (row.id === 'global' || row.id === 'ils') && typeof row.body === 'string' && row.body.trim()) data[row.id] = row.body;
      });
      if (modal && modal.open) render();
    } catch (e) {}
  }

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('dialog');
    modal.id = 'kb-rules-modal';
    modal.className = 'kb-rules-modal';
    modal.innerHTML = `
      <div class="kb-rules-shell">
        <div class="kb-rules-head">
          <h2>${esc(tr('title'))}</h2>
          <div class="kb-rules-actions">
            <span class="kb-rules-status" id="kb-rules-status"></span>
            <button type="button" class="kb-rules-edit" id="kb-rules-edit" hidden>${esc(tr('edit'))}</button>
            <button type="button" class="kb-rules-close" id="kb-rules-close" aria-label="${esc(tr('close'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          </div>
        </div>
        <div class="kb-rules-tabs" role="tablist">
          <button type="button" role="tab" class="kb-rules-tab" data-tab="global" aria-selected="true">${esc(tr('global'))}</button>
          <button type="button" role="tab" class="kb-rules-tab" data-tab="ils" aria-selected="false">${esc(tr('ils'))}</button>
        </div>
        <div class="kb-rules-body" id="kb-rules-body"></div>
      </div>`;
    document.body.append(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    modal.querySelector('#kb-rules-close').addEventListener('click', () => modal.close());
    modal.querySelector('#kb-rules-edit').addEventListener('click', () => {
      if (!isAdmin) return;
      editing = !editing;
      status = '';
      statusBad = false;
      render();
    });
    modal.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
      tab = b.dataset.tab;
      editing = false;
      status = '';
      statusBad = false;
      render();
    }));
    return modal;
  }

  openBtn.addEventListener('click', () => {
    ensureModal();
    render();
    if (!modal.open) modal.showModal();
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('[data-lang]')) {
      setTimeout(() => { if (modal && modal.open) render(); }, 80);
    }
  });

  if (window.LNAuth) {
    window.LNAuth.ready.then((client) => {
      sb = client;
      pub = (window.LNAuth.publicSb && window.LNAuth.publicSb()) || client;
      isAdmin = isAdminRow(window.LNAuth.profile() || window.LNAuth.profileCache());
      if (modal && modal.open) render();
      load();
    });
    window.LNAuth.onChange(() => {
      const p = window.LNAuth.profile() || (window.LNAuth.session() && window.LNAuth.session().__cached ? window.LNAuth.profileCache() : null);
      const next = isAdminRow(p);
      if (next !== isAdmin) { isAdmin = next; if (modal && modal.open) render(); }
    });
  }
})();
