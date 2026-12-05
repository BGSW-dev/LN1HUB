(function () {
  const root = document.getElementById('pf-root');
  if (!root) return;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const tr = (k) => (typeof t === 'function' ? t(k) : k);

  if (typeof TRANSLATIONS !== 'undefined') {
    Object.assign(TRANSLATIONS.ru, {
      pf_title: 'Профиль',
      pf_login_required: 'Войдите через Discord, чтобы открыть профиль.',
      pf_login_btn: 'Войти через Discord',
      pf_loading: 'Загрузка профиля…',
      pf_error: 'Не удалось загрузить профиль. Попробуйте позже.',
      pf_retry: 'Повторить',
      pf_saved: 'Изменения сохранены',
      pf_save_error: 'Не удалось сохранить',
      pf_save: 'Сохранить',
      pf_username: 'Имя пользователя',
      pf_display_name: 'Отображаемое имя',
      pf_avatar: 'Ссылка на аватар',
      pf_bio: 'О себе',
      pf_stats: 'Статистика',
      pf_member_since: 'На сайте с',
      pf_id: 'ID пользователя',
    });
    Object.assign(TRANSLATIONS.en, {
      pf_title: 'Profile',
      pf_login_required: 'Log in with Discord to view your profile.',
      pf_login_btn: 'Log in with Discord',
      pf_loading: 'Loading profile…',
      pf_error: 'Failed to load profile. Try again later.',
      pf_retry: 'Retry',
      pf_saved: 'Changes saved',
      pf_save_error: 'Failed to save',
      pf_save: 'Save',
      pf_username: 'Username',
      pf_display_name: 'Display name',
      pf_avatar: 'Avatar URL',
      pf_bio: 'About me',
      pf_stats: 'Stats',
      pf_member_since: 'Member since',
      pf_id: 'User ID',
    });
  }

  let renderedUid = null;
  let renderedFrom = null;

  function showLoading() {
    root.replaceChildren();
    const wrap = el('div', 'pf-loading');
    wrap.append(el('div', 'pf-spinner'));
    wrap.append(el('p', null, tr('pf_loading')));
    root.append(wrap);
  }

  function showLoginRequired() {
    root.replaceChildren();
    const box = el('div', 'pf-empty');
    box.append(el('h2', null, tr('pf_title')));
    box.append(el('p', null, tr('pf_login_required')));
    const btn = el('button', 'btn pf-login', tr('pf_login_btn'));
    btn.type = 'button';
    btn.addEventListener('click', () => window.LNAuth && window.LNAuth.login());
    box.append(btn);
    root.append(box);
  }

  function showError(msg) {
    root.replaceChildren();
    const box = el('div', 'pf-empty');
    box.append(el('h2', null, tr('pf_title')));
    box.append(el('p', null, msg || tr('pf_error')));
    const btn = el('button', 'btn', tr('pf_retry'));
    btn.type = 'button';
    btn.addEventListener('click', () => init());
    box.append(btn);
    root.append(box);
  }

  function avatarUrl(p) {
    if (p && p.avatar_url) return p.avatar_url;
    const s = window.LNAuth && window.LNAuth.session();
    const meta = (s && s.user && s.user.user_metadata) || {};
    return meta.avatar_url || null;
  }

  function displayName(p) {
    if (p && (p.display_name || p.username)) return p.display_name || p.username;
    const s = window.LNAuth && window.LNAuth.session();
    const meta = (s && s.user && s.user.user_metadata) || {};
    return meta.full_name || meta.name || 'user';
  }

  function renderProfile(p, opts = {}) {
    const uid = (p && p.id) || (window.LNAuth && window.LNAuth.session()?.user?.id);
    if (!uid) return;
    if (renderedUid === uid && renderedFrom === 'fresh' && opts.source !== 'fresh') return;

    root.replaceChildren();
    const wrap = el('div', 'pf-wrap');

    const header = el('div', 'pf-header');
    const av = el('div', 'pf-avatar');
    const url = avatarUrl(p);
    if (url && /^https?:\/\//.test(url)) {
      const img = document.createElement('img');
      img.src = url; img.alt = ''; img.referrerPolicy = 'no-referrer';
      img.onerror = () => { img.remove(); av.textContent = displayName(p).charAt(0).toUpperCase(); };
      av.append(img);
    } else {
      av.textContent = displayName(p).charAt(0).toUpperCase();
    }
    header.append(av);

    const titles = el('div', 'pf-titles');
    titles.append(el('h1', 'pf-name', displayName(p)));
    if (p && p.username && p.username !== p.display_name) {
      titles.append(el('span', 'pf-handle', '@' + p.username));
    }
    if (p && p.bio) titles.append(el('p', 'pf-bio', p.bio));
    header.append(titles);
    wrap.append(header);

    const meta = el('div', 'pf-meta');
    if (p && p.created_at) {
      const d = new Date(p.created_at);
      meta.append(el('span', 'pf-meta-item',
        tr('pf_member_since') + ': ' + d.toLocaleDateString()));
    }
    meta.append(el('span', 'pf-meta-item', tr('pf_id') + ': ' + uid));
    wrap.append(meta);

    const isSelf = window.LNAuth && window.LNAuth.session()?.user?.id === uid;
    if (isSelf && opts.source !== 'session') {
      wrap.append(buildEditForm(p));
    }

    if (opts.source === 'cache') {
      const note = el('div', 'pf-stale-note');
      note.append(el('span', 'pf-dot'));
      note.append(el('span', null, tr('pf_loading')));
      wrap.append(note);
    }

    root.append(wrap);
    renderedUid = uid;
    renderedFrom = opts.source || 'fresh';
  }

  function buildEditForm(p) {
    const form = el('form', 'pf-form');
    form.addEventListener('submit', onSave);

    const field = (labelKey, name, value, type = 'text') => {
      const f = el('label', 'pf-field');
      f.append(el('span', 'pf-label', tr(labelKey)));
      const inp = document.createElement(type === 'textarea' ? 'textarea' : 'input');
      inp.name = name;
      inp.value = value || '';
      if (type !== 'textarea') inp.type = type;
      if (name === 'bio') inp.rows = 4;
      f.append(inp);
      return f;
    };

    form.append(field('pf_username', 'username', p && p.username));
    form.append(field('pf_display_name', 'display_name', p && p.display_name));
    form.append(field('pf_avatar', 'avatar_url', p && p.avatar_url));
    form.append(field('pf_bio', 'bio', p && p.bio, 'textarea'));

    const actions = el('div', 'pf-actions');
    const save = el('button', 'btn', tr('pf_save'));
    save.type = 'submit';
    const status = el('span', 'pf-status');
    actions.append(save, status);
    form.append(actions);
    form._status = status;
    return form;
  }

  async function onSave(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const status = form._status;
    const sb = window.LNAuth && window.LNAuth.sb();
    const session = window.LNAuth && window.LNAuth.session();
    if (!sb || !session) return;

    const fd = new FormData(form);
    const patch = {
      id: session.user.id,
      username: String(fd.get('username') || '').trim() || null,
      display_name: String(fd.get('display_name') || '').trim() || null,
      avatar_url: String(fd.get('avatar_url') || '').trim() || null,
      bio: String(fd.get('bio') || '').trim() || null,
    };

    status.textContent = tr('pf_loading');
    status.className = 'pf-status';
    try {
      const { data, error } = await sb.from('profiles').upsert(patch, { onConflict: 'id' }).select().single();
      if (error) throw error;
      status.textContent = tr('pf_saved');
      status.classList.add('ok');
      if (data) renderProfile(data, { source: 'fresh' });
      try { window.dispatchEvent(new CustomEvent('ln:profile-updated', { detail: data })); } catch (_) {}
    } catch (err) {
      console.error('[profile] save failed', err);
      status.textContent = tr('pf_save_error');
      status.classList.add('err');
    }
  }

  async function init() {
    if (!window.LNAuth) {
      await new Promise((r) => setTimeout(r, 50));
      if (!window.LNAuth) return showError('LNAuth не загружен');
    }

    showLoading();

    const cached = window.LNAuth.profileCache();
    if (cached) renderProfile(cached, { source: 'cache' });

    await window.LNAuth.ready;

    const session = window.LNAuth.session();
    if (!session) {
      await new Promise((r) => setTimeout(r, 800));
      if (!window.LNAuth.session()) return showLoginRequired();
    }

    if (!cached) {
      const s = window.LNAuth.session();
      const meta = (s && s.user && s.user.user_metadata) || {};
      renderProfile({
        id: s.user.id,
        display_name: meta.full_name || meta.name,
        avatar_url: meta.avatar_url,
      }, { source: 'session' });
    }

    try { await window.LNAuth.loadProfile(); } catch (_) {}

    const fresh = window.LNAuth.profile();
    if (fresh) {
      renderProfile(fresh, { source: 'fresh' });
    } else if (!cached) {
      const note = document.querySelector('.pf-stale-note');
      if (note) note.replaceChildren(el('span', null, tr('pf_error')));
    }
  }

  const prevRefresh = window.refreshAllContent;
  window.refreshAllContent = function (l) {
    if (prevRefresh) prevRefresh(l);
    const p = window.LNAuth && window.LNAuth.profile();
    const c = window.LNAuth && window.LNAuth.profileCache();
    const s = window.LNAuth && window.LNAuth.session();
    if (p) renderProfile(p, { source: 'fresh' });
    else if (c) renderProfile(c, { source: 'cache' });
    else if (s) init();
    else showLoginRequired();
  };

  window.addEventListener('ln:profile-updated', (e) => {
    if (e && e.detail) renderProfile(e.detail, { source: 'fresh' });
  });

  if (window.LNAuth && window.LNAuth.onChange) {
    window.LNAuth.onChange(() => {
      const s = window.LNAuth.session();
      if (!s) return showLoginRequired();
      init();
    });
  }

  init();
})();
