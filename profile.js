(function () {
  const root = document.getElementById('pf-root');
  if (!root) return;

  const T = {
    ru: {
      login: 'Войдите, чтобы увидеть свой профиль', loginBtn: 'Войти через Discord', notFound: 'Профиль не найден', edit: 'Редактировать', done: 'Готово', save: 'Сохранить', saving: 'Сохранение…', saved: 'Сохранено ✓', err: 'Ошибка: ', taken: 'Этот ник уже занят', bad: 'Ник: 3–24 символа, латиница, цифры, _ . -', migration: 'Не хватает новых полей профиля. Примените supabase_migration.sql в Supabase.', noRow: 'Профиль не найден в базе данных. Перезайдите через Discord или напишите администратору.',
      name: 'Отображаемое имя', username: 'Ник (в ссылке профиля)', bio: 'О себе', accent: 'Цвет акцента', banner: 'Баннер', bannerUrl: 'Своя картинка или GIF (https://…)', avatar: 'Ссылка на аватар (https://…) — пусто = из Discord', frame: 'Рамка аватара', src: 'Ник на speedrun.com', pts: 'Очки', world: 'Мировая таблица', place: 'место', noPts: 'Укажи ник на speedrun.com, чтобы увидеть очки', since: 'На сайте с ', customize: 'Кастомизация', preview: 'Так профиль видят другие', https: 'Ссылка должна начинаться с https://', empty: 'Пока ничего не написано.', records: 'Records', overview: 'Профиль', noRecords: 'Рекорды пока не найдены', title: 'Титул', titleNote: 'Титул выдают администраторы.', role: 'Роль', roleUser: 'Игрок', roleMod: 'Модератор', roleAdmin: 'Администратор', country: 'Страна', noCountry: 'Не указана', more: 'Ещё…', close: 'Закрыть', appearance: 'Оформление', colors: 'Цвета', effects: 'Эффекты', profileTab: 'Профиль', background: 'Подложка профиля', defaultStyle: 'Стандартная', glassStyle: 'Стекло', stickers: 'Стикеры', sticker1: 'Стикер 1 (эмодзи или https://…)', sticker2: 'Стикер 2 (эмодзи или https://…)', nameColor: 'Цвет имени', usernameColor: 'Цвет ника', defaultColor: 'По умолчанию', gradient: 'Свой градиент баннера', from: 'Начальный цвет', to: 'Конечный цвет', angle: 'Угол', animation: 'Анимация карточки', particles: 'Частицы', animNone: 'Без анимации', animPulse: 'Пульсация свечения', animFloat: 'Левитация', animGlitch: 'Глитч', particlesNone: 'Нет частиц', particlesEmbers: 'Искры', particlesDust: 'Пыльца', font: 'Шрифт имени', adminEdit: 'Административное редактирование', adminHint: 'Вы редактируете чужой профиль.', chars: 'символов', select: 'Выбрать', showRecords: 'Показывать рекорды', showRecordsHint: 'Если выключено, рекорды скрыты в профиле для всех.',
      loading: 'Загрузка профиля…', retry: 'Повторить', noPerm: 'Нет прав на изменение этого профиля', verified: 'Подтверждён', unverified: 'Не подтверждён', verifyBtn: 'Подтвердить аккаунт', verifyCopied: 'Заявка скопирована! Отправь её администратору в Discord (baki_drovosek).', verifyHint: 'У speedrun.com нет OAuth, поэтому владение подтверждает админ. Нажми кнопку и отправь скопированную заявку администратору в Discord.', verifyResetHint: 'При смене ника подтверждение сбрасывается.', verifyAdmin: 'Владение speedrun.com подтверждено', verifyAdminHint: 'Ставь галочку только после проверки, что игрок действительно владеет этим аккаунтом.', srcFound: 'Найден в таблице', srcNotFound: 'В таблице пока не найден — можно сохранить, очки появятся после добавления в рейтинг', srcTaken: 'Этот аккаунт speedrun.com уже привязан к другому профилю', migrationV3: 'Примените supabase_migration_v3.sql в Supabase для привязки speedrun.com.', socials: 'Соцсети', socialsHint: 'Ссылки на ваши каналы — появятся в профиле рядом со статистикой.', socialBad: 'Неверная ссылка', socialCopied: 'Ник скопирован', migrationV11: 'Не хватает поля соцсетей. Примените supabase_migration_v11.sql в Supabase.', openRun: 'Открыть забег',
    },
    en: {
      login: 'Log in to see your profile', loginBtn: 'Log in with Discord', notFound: 'Profile not found', edit: 'Edit', done: 'Done', save: 'Save', saving: 'Saving…', saved: 'Saved ✓', err: 'Error: ', taken: 'This username is taken', bad: 'Username: 3–24 chars, letters, digits, _ . -', migration: 'New profile fields are missing. Apply supabase_migration.sql in Supabase.', noRow: 'Profile was not found in the database. Log in again via Discord or contact an administrator.',
      name: 'Display name', username: 'Username (in profile link)', bio: 'About me', accent: 'Accent color', banner: 'Banner', bannerUrl: 'Custom image or GIF (https://…)', avatar: 'Avatar link (https://…) — empty = from Discord', frame: 'Avatar frame', src: 'speedrun.com name', pts: 'Points', world: 'World table', place: 'place', noPts: 'Add your speedrun.com name to see points', since: 'Member since ', customize: 'Customization', preview: 'This is how others see you', https: 'Link must start with https://', empty: 'Nothing written yet.', records: 'Records', overview: 'Profile', noRecords: 'No records found yet', title: 'Title', titleNote: 'Titles are granted by administrators.', role: 'Role', roleUser: 'Player', roleMod: 'Moderator', roleAdmin: 'Admin', country: 'Country', noCountry: 'Not set', more: 'More...', close: 'Close', appearance: 'Appearance', colors: 'Colors', effects: 'Effects', profileTab: 'Profile', background: 'Profile background', defaultStyle: 'Default', glassStyle: 'Glass', stickers: 'Stickers', sticker1: 'Sticker 1 (emoji or https://…)', sticker2: 'Sticker 2 (emoji or https://…)', nameColor: 'Display name color', usernameColor: 'Username color', defaultColor: 'Default', gradient: 'Custom banner gradient', from: 'From', to: 'To', angle: 'Angle', animation: 'Card animation', particles: 'Particles', animNone: 'No animation', animPulse: 'Glow pulse', animFloat: 'Levitation', animGlitch: 'Glitch', particlesNone: 'No particles', particlesEmbers: 'Embers', particlesDust: 'Dust', font: 'Display name font', adminEdit: 'Administrative editing', adminHint: 'You are editing another player’s profile.', chars: 'characters', select: 'Select', showRecords: 'Show records', showRecordsHint: 'When off, records are hidden on your profile for everyone.',
      loading: 'Loading profile…', retry: 'Retry', noPerm: 'You do not have permission to edit this profile', verified: 'Verified', unverified: 'Unverified', verifyBtn: 'Verify account', verifyCopied: 'Request copied! Send it to an administrator on Discord (baki_drovosek).', verifyHint: 'speedrun.com has no OAuth, so an admin verifies ownership. Click the button and send the copied request to an admin on Discord.', verifyResetHint: 'Changing your nickname resets verification.', verifyAdmin: 'speedrun.com ownership verified', verifyAdminHint: 'Check this only after confirming the player owns the speedrun.com account.', srcFound: 'Found on leaderboard', srcNotFound: 'Not on the leaderboard yet — you can save, points will appear once added', srcTaken: 'This speedrun.com account is already linked to another profile', migrationV3: 'Apply supabase_migration_v3.sql in Supabase to enable speedrun.com linking.', socials: 'Socials', socialsHint: 'Links to your channels — they appear on the profile next to the stats.', socialBad: 'Invalid link', socialCopied: 'Nickname copied', migrationV11: 'Socials field is missing. Apply supabase_migration_v11.sql in Supabase.', openRun: 'Open run'
    }
  };
  const lang = () => { try { return localStorage.getItem('siteLang') || 'ru'; } catch (e) { return 'ru'; } };
  const tr = (k) => (T[lang()] || T.ru)[k] || k;

  const BANNERS = [
    { id: 'dark', css: 'linear-gradient(135deg,#2a2d35,#0e0f12)', ru: 'Тьма', en: 'Dark' },
    { id: 'gold', css: 'linear-gradient(135deg,#5a4510,#1a1405)', ru: 'Золото', en: 'Gold' },
    { id: 'violet', css: 'linear-gradient(135deg,#3b2a6b,#120c24)', ru: 'Фиолет', en: 'Violet' },
    { id: 'ocean', css: 'linear-gradient(135deg,#0f4c5c,#071a22)', ru: 'Океан', en: 'Ocean' },
    { id: 'crimson', css: 'linear-gradient(135deg,#6b1f2a,#1a0709)', ru: 'Багровый', en: 'Crimson' },
    { id: 'forest', css: 'linear-gradient(135deg,#1f4d2e,#08160c)', ru: 'Лес', en: 'Forest' },
    { id: 'dusk', css: 'linear-gradient(135deg,#6b3a1f,#2b1230)', ru: 'Сумерки', en: 'Dusk' },
    { id: 'ember', css: 'linear-gradient(135deg,#6d2206,#1b0703)', ru: 'Угли', en: 'Ember' },
    { id: 'ice', css: 'linear-gradient(135deg,#164e63,#071722)', ru: 'Лёд', en: 'Ice' },
    { id: 'toxic', css: 'linear-gradient(135deg,#365314,#101803)', ru: 'Токсин', en: 'Toxic' },
    { id: 'royal', css: 'linear-gradient(135deg,#3b1f8c,#130825)', ru: 'Королевский', en: 'Royal' },
    { id: 'mono', css: 'linear-gradient(135deg,#3f434b,#0b0c0f)', ru: 'Монохром', en: 'Mono' },
    { id: 'rose', css: 'linear-gradient(135deg,#6d1f43,#210713)', ru: 'Роза', en: 'Rose' },
    { id: 'slate', css: 'linear-gradient(135deg,#273449,#090d14)', ru: 'Шифер', en: 'Slate' },
    { id: 'sand', css: 'linear-gradient(135deg,#6d5620,#211806)', ru: 'Песок', en: 'Sand' }
  ];
  const GRADIENTS = [
    { id: 'sunset', from: '#ff8a3d', to: '#6b1f8c', angle: 135, ru: 'Закат', en: 'Sunset' },
    { id: 'abyss', from: '#00d0ff', to: '#08111f', angle: 145, ru: 'Бездна', en: 'Abyss' },
    { id: 'venom', from: '#9dff2f', to: '#063315', angle: 125, ru: 'Веном', en: 'Venom' },
    { id: 'blood', from: '#ff2f4f', to: '#25030a', angle: 135, ru: 'Кровь', en: 'Blood' },
    { id: 'hazard', from: '#ffe45c', to: '#171307', angle: 120, ru: 'Опасность', en: 'Hazard' }
  ];
  const FRAMES = [
    { id: 'none', ru: 'Без рамки', en: 'None' }, { id: 'ring', ru: 'Кольцо', en: 'Ring' }, { id: 'glow', ru: 'Свечение', en: 'Glow' }, { id: 'dash', ru: 'Пунктир', en: 'Dash' }, 
    { id: 'neon', ru: 'Неоновая пульсация', en: 'Neon pulse' }, { id: 'conic', ru: 'Вращающийся градиент', en: 'Conic gradient' }, { id: 'liquid', ru: 'Плавление', en: 'Liquid metal' }, { id: 'fire', ru: 'Огненное кольцо', en: 'Fire ring' }, { id: 'frost', ru: 'Ледяная корка', en: 'Frost' },
    { id: 'glitch', ru: 'Глитч', en: 'Glitch' }, { id: 'double', ru: 'Двойное кольцо', en: 'Double ring' }, { id: 'inner', ru: 'Внутренняя тень', en: 'Inner shadow' },
    { id: 'shadow', ru: 'Жёсткая тень', en: 'Hard shadow' }, { id: 'pulse', ru: 'Пульсирующее кольцо', en: 'Pulse ring' }, { id: 'comet', ru: 'Комета', en: 'Comet' }, { id: 'aurora', ru: 'Аврора', en: 'Aurora' }, { id: 'candy', ru: 'Конфета', en: 'Candy' },
    { id: 'toxic', ru: 'Токсичная', en: 'Toxic' }, { id: 'gold', ru: 'Золотая', en: 'Gold' },
    { id: 'silver', ru: 'Серебряная', en: 'Silver' }, { id: 'blood', ru: 'Кровавая', en: 'Blood' }, { id: 'mono', ru: 'Монохром', en: 'Mono' }, { id: 'prism', ru: 'Призма', en: 'Prism' }, { id: 'static', ru: 'Статика', en: 'Static' }
  ];
  const SWATCHES = ['#f2c230', '#ff6b6b', '#ff9f43', '#2ecc71', '#1abc9c', '#3498db', '#9b59b6', '#ff78c4', '#e5e7eb', '#ffd700', '#00e5ff', '#00ff9d', '#7cff00', '#ff3d81', '#b537f2', '#6c7cff', '#38bdf8', '#34d399', '#f97316', '#ef4444', '#a3e635', '#22d3ee', '#f0abfc', '#facc15', '#94a3b8', '#f8fafc', '#78350f', '#312e81', '#0f766e', '#be123c'];
  const FONTS = [
    { id: 'oswald', css: "'Oswald', sans-serif", label: 'Oswald' }, { id: 'rajdhani', css: "'Rajdhani', sans-serif", label: 'Rajdhani' }, { id: 'orbitron', css: "'Orbitron', sans-serif", label: 'Orbitron' },
    { id: 'chakra', css: "'Chakra Petch', sans-serif", label: 'Chakra Petch' }, { id: 'teko', css: "'Teko', sans-serif", label: 'Teko' }, { id: 'russo', css: "'Russo One', sans-serif", label: 'Russo One' }, { id: 'bebas', css: "'Bebas Neue', sans-serif", label: 'Bebas Neue' }
  ];
  const COUNTRIES = [['',''],['RU','Russia'],['UA','Ukraine'],['BY','Belarus'],['KZ','Kazakhstan'],['US','United States'],['GB','United Kingdom'],['DE','Germany'],['FR','France'],['PL','Poland'],['NL','Netherlands'],['ES','Spain'],['IT','Italy'],['PT','Portugal'],['BR','Brazil'],['CA','Canada'],['AU','Australia'],['JP','Japan'],['KR','South Korea'],['CN','China'],['TR','Turkey'],['SE','Sweden'],['NO','Norway'],['FI','Finland'],['DK','Denmark'],['CZ','Czechia'],['SK','Slovakia'],['RO','Romania'],['BG','Bulgaria'],['RS','Serbia'],['HR','Croatia'],['SI','Slovenia'],['LV','Latvia'],['LT','Lithuania'],['EE','Estonia'],['GE','Georgia'],['AM','Armenia'],['AZ','Azerbaijan'],['UZ','Uzbekistan']];
  const ANIMATIONS = [{ id: 'none', key: 'animNone' }, { id: 'pulse', key: 'animPulse' }, { id: 'float', key: 'animFloat' }, { id: 'glitch', key: 'animGlitch' }];
  const PARTICLES = [{ id: 'none', key: 'particlesNone' }, { id: 'embers', key: 'particlesEmbers' }, { id: 'dust', key: 'particlesDust' }];
  const BADGES = { admin: ['Админ', 'Admin'], mod: ['Модератор', 'Moderator'], legend: ['Легенда', 'Legend'], founder: ['Основатель', 'Founder'], verified: ['Верифицирован', 'Verified'] };
  const CAT_NAMES = { any: ['Any%', 'Any%'], restricted: ['Any% Restricted', 'Any% Restricted'], rope: ['Rope%', 'Rope%'], nomes: ['All Nomes / Statues', 'All Nomes / Statues'], hundred: ['100%', '100%'], dlc_any: ['Any% All DLC', 'Any% All DLC'], il: ['IL', 'IL'], dlc_il: ['DLC IL', 'DLC IL'] };
  const CAT_ORDER = ['any', 'restricted', 'rope', 'nomes', 'hundred', 'dlc_any', 'il', 'dlc_il'];

  const SOCIALS = [
    {
      id: 'twitch', label: 'Twitch', ph: 'twitch.tv/nick',
      hint: { ru: 'twitch.tv/nick · player.twitch.tv/?channel=nick', en: 'twitch.tv/nick · player.twitch.tv/?channel=nick' },
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/></svg>'
    },
    {
      id: 'youtube', label: 'YouTube', ph: 'youtube.com/@nick',
      hint: { ru: 'youtube.com/@nick · /c/nick · /user/nick · /channel/UC…', en: 'youtube.com/@nick · /c/nick · /user/nick · /channel/UC…' },
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4L15.8 12z"/></svg>'
    },
    {
      id: 'bilibili', label: 'BiliBili', ph: 'space.bilibili.com/12345',
      hint: { ru: 'space.bilibili.com/12345 · bilibili.com/space/12345', en: 'space.bilibili.com/12345 · bilibili.com/space/12345' },
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 2 10 4.5h4L16.5 2 18 3.5 16.5 5H20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3.5L6 3.5zM7 9.5a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1zm9 0a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1z"/></svg>'
    },
    {
      id: 'discord', label: 'Discord', copy: true, ph: 'nick или nick#0000',
      hint: { ru: 'Ник, а не ссылка — по клику копируется', en: 'Nickname, not a link — click to copy' },
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/></svg>'
    }
  ];
  const TWITCH_RESERVED = new Set(['videos', 'directory', 'search', 'settings', 'subscriptions', 'inventory', 'drops', 'wallet', 'turbo', 'friends', 'jobs', 'downloads', 'store', 'p', 'login', 'signup', 'about', 'privacy', 'terms']);
  const twitchUrl = (nick) => (TWITCH_RESERVED.has(nick) ? null : 'https://twitch.tv/' + nick);

  function parseSocial(id, raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s) return '';
    if (id === 'twitch') {
      let m = s.match(/^(?:https?:\/\/)?(?:[a-z0-9-]+\.)?twitch\.tv\/\?(?:[^#]*?&)?channel=([a-z0-9_]{3,25})/i);
      if (m) return twitchUrl(m[1].toLowerCase());
      m = s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?twitch\.tv\/(?:tv\/)?([a-z0-9_]{3,25})(?:[/?#].*)?$/i);
      if (m) return twitchUrl(m[1].toLowerCase());
      m = s.match(/^@?([a-z0-9_]{3,25})$/i);
      return m ? twitchUrl(m[1].toLowerCase()) : null;
    }
    if (id === 'youtube') {
      let m = s.match(/^@([a-z0-9._-]{3,30})$/i);
      if (m) return 'https://www.youtube.com/@' + m[1];
      m = s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?youtube\.com\/(?:@([a-z0-9._-]{3,30})|c\/([a-z0-9._-]{2,60})|user\/([a-z0-9._-]{2,60})|channel\/(UC[a-z0-9_-]{10,30}))\/?(?:[?#].*)?$/i);
      if (!m) return null;
      if (m[1]) return 'https://www.youtube.com/@' + m[1];
      if (m[2]) return 'https://www.youtube.com/c/' + m[2];
      if (m[3]) return 'https://www.youtube.com/user/' + m[3];
      return 'https://www.youtube.com/channel/' + m[4];
    }
    if (id === 'bilibili') {
      let m = s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:space\.)?bilibili\.com\/(?:space\/)?(\d{3,20})\/?(?:[?#].*)?$/i);
      if (m) return 'https://space.bilibili.com/' + m[1];
      m = s.match(/^(\d{3,20})$/);
      return m ? 'https://space.bilibili.com/' + m[1] : null;
    }
    if (id === 'discord') {
      if (/^https?:\/\//i.test(s) || /discord\.(gg|com|io)/i.test(s)) return null;
      const nick = s.replace(/^@/, '');
      return /^[a-z0-9._-]{2,32}(?:#\d{4})?$/i.test(nick) ? nick : null;
    }
    return null;
  }

  function socialText(id, value) {
    if (id === 'discord') return value;
    try { const u = new URL(value); return (u.hostname + u.pathname).replace(/\/$/, ''); } catch (e) { return value; }
  }

  let socialTipEl = null;
  function socialTip() {
    if (!socialTipEl) {
      socialTipEl = el('div', 'pf-social-tip');
      socialTipEl.setAttribute('role', 'tooltip');
      document.body.append(socialTipEl);
    }
    return socialTipEl;
  }
  function showSocialTip(node, text) {
    const tip = socialTip();
    tip.textContent = text;
    tip.classList.add('show');
    const r = node.getBoundingClientRect();
    tip.style.visibility = 'hidden';
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let top = r.top - th - 10;
    if (top < 8) top = r.bottom + 10;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));
    tip.style.left = Math.round(left) + 'px';
    tip.style.top = Math.round(top) + 'px';
    tip.style.visibility = '';
  }
  function hideSocialTip() { if (socialTipEl) socialTipEl.classList.remove('show'); }
  document.addEventListener('scroll', hideSocialTip, true);
  window.addEventListener('resize', hideSocialTip);

  function socialsBlock(p) {
    const data = p && p.socials && typeof p.socials === 'object' ? p.socials : null;
    if (!data) return null;
    const items = SOCIALS.map((s) => ({ s, v: parseSocial(s.id, data[s.id]) })).filter((x) => x.v);
    if (!items.length) return null;
    const box = el('div', 'pf-socials');
    items.forEach(({ s, v }) => {
      let node;
      if (s.copy) { node = el('button', 'pf-social'); node.type = 'button'; }
      else { node = el('a', 'pf-social'); node.href = v; node.target = '_blank'; node.rel = 'noopener noreferrer'; }
      const label = s.label + ' · ' + socialText(s.id, v);
      node.setAttribute('aria-label', label);
      node.dataset.tip = label;
      node.innerHTML = s.icon;
      node.addEventListener('mouseenter', () => showSocialTip(node, node.dataset.tip));
      node.addEventListener('mouseleave', hideSocialTip);
      node.addEventListener('focus', () => showSocialTip(node, node.dataset.tip));
      node.addEventListener('blur', hideSocialTip);
      if (s.copy) {
        let timer = null;
        const copy = () => {
          const done = () => {
            node.classList.add('copied');
            node.dataset.tip = tr('socialCopied');
            showSocialTip(node, node.dataset.tip);
            clearTimeout(timer);
            timer = setTimeout(() => {
              node.classList.remove('copied');
              node.dataset.tip = label;
              if (socialTipEl && socialTipEl.classList.contains('show')) showSocialTip(node, label);
            }, 1600);
          };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done).catch(() => {});
            else done();
          } catch (e) {}
        };
        node.addEventListener('click', copy);
      }
      box.append(node);
    });
    return box;
  }

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const httpsUrl = (s) => typeof s === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(s);
  const hex = (s, fallback = '#f2c230') => (/^#[0-9a-fA-F]{6}$/.test(s || '') ? s : fallback);
  const cleanText = (s, max = 120) => String(s || '').replace(/[--]/g, '').trim().slice(0, max);
  const normId = (s) => String(s || '').toLowerCase();
  const optionName = (o) => o[lang()] || o.en || o.label || o.id;
  const FRAME_ALIAS = { triple: 'double', royal: 'gold', orbit: 'comet', cyber: 'glitch', ember: 'fire', spin: 'conic' };
  const frameById = (id) => FRAMES.find((f) => f.id === (FRAME_ALIAS[id] || id)) || FRAMES[0];
  const bannerById = (id) => BANNERS.find((b) => b.id === id) || BANNERS[0];
  const fontById = (id) => FONTS.find((f) => f.id === id) || FONTS[0];
  const countryName = (code) => (COUNTRIES.find((c) => c[0] === code) || [null, tr('noCountry')])[1];
  const flagUrl = (code) => /^[a-z]{2}$/i.test(code || '') ? `https://flagcdn.com/w40/${code.toLowerCase()}.png` : '';

  let sb = null, me = null, own = null, shown = null, editing = false, draft = null, notice = '', editTab = 'profile', lastSig = '', initialRendered = false, profileCharts = null;
  let modal = null;

  function isAdminProfile(p) { return !!p && (normId(p.role) === 'admin' || (Array.isArray(p.badges) && p.badges.some((b) => normId(b) === 'admin'))); }
  function canModerate() { return !!(me && own && isAdminProfile(own)); }
  function canEditShown() { return !!(me && own && shown && (own.id === shown.id || isAdminProfile(own))); }
  function defaultDraft(p) {
    return { display_name: p.display_name || '', username: p.username || '', bio: p.bio || '', src_name: p.src_name || '', src_id: p.src_id || '', src_verified: !!p.src_verified, title: p.title || '', role: p.role || 'user', country_code: p.country_code || '', accent: p.accent || '#f2c230', banner_preset: p.banner_preset || 'dark', banner_url: p.banner_url || '', avatar_url: p.avatar_url || '', frame: p.frame || 'none', card_style: p.card_style || 'default', banner_gradient: p.banner_gradient || null, name_color: p.name_color || '', username_color: p.username_color || '', display_font: p.display_font || 'oswald', show_records: p.show_records !== false, sticker_1: p.sticker_1 || '', sticker_2: p.sticker_2 || '', profile_animation: p.profile_animation || 'none', particle_effect: p.particle_effect || 'none', socials: (p.socials && typeof p.socials === 'object' && !Array.isArray(p.socials)) ? { ...p.socials } : {} };
  }
  function gradientCss(g) { return g && hex(g.from, '') && hex(g.to, '') ? `linear-gradient(${Number(g.angle) || 135}deg, ${hex(g.from)}, ${hex(g.to)})` : bannerById('dark').css; }
  function bannerCss(p) { const d = defaultDraft(p); return d.banner_preset === 'custom' ? gradientCss(d.banner_gradient) : bannerById(d.banner_preset).css; }
  const EMOJI_RE = /\p{Extended_Pictographic}/u;
  const graphemes = (s) => (typeof Intl !== 'undefined' && Intl.Segmenter) ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s), (x) => x.segment) : Array.from(s);
  function normSticker(v) {
    v = String(v || '').trim(); if (!v || /^https?:\/\//i.test(v)) return v;
    const g = graphemes(v); const e = g.find((x) => EMOJI_RE.test(x));
    return e ? e : g.slice(0, 3).join('');
  }
  function stickerNode(value, cls) { value = normSticker(value); if (!value) return null; const s = el('span', 'pf-sticker ' + cls); if (httpsUrl(value)) { const i = el('img'); i.src = value; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => s.remove(); s.append(i); } else { s.textContent = value; if (!EMOJI_RE.test(value)) s.classList.add('pf-sticker-text'); } return s; }

  function worldRowFor(p) {
    if (!p) return null;
    const rows = window.WORLD_DATA || [];
    if (p.src_id) { const byId = rows.find((r) => r.sid && r.sid === p.src_id); if (byId) return byId; }
    if (p.src_name) return rows.find((r) => normId(r.name) === normId(p.src_name)) || null;
    return null;
  }
  function boardRowFor(nick) {
    return nick ? (window.WORLD_DATA || []).find((r) => normId(r.name) === normId(nick)) || null : null;
  }
  function points(p) {
    const rows = (window.WORLD_DATA || []).slice().sort((a, b) => b.points - a.points);
    const row = worldRowFor(p);
    if (!row) return null;
    const place = 1 + rows.filter((r) => r.points > row.points).length;
    return { pts: row.points, place, sid: row.sid || null };
  }
  function recordMatches(row, p) {
    if (p.src_id && row.sid) return row.sid === p.src_id;
    return !!p.src_name && normId(row.name) === normId(p.src_name);
  }
  function collectRecords(p) {
    const sources = [{ key: 'world', label: lang() === 'en' ? 'PC · World' : 'ПК · Мир', rows: window.WORLD_DATA || [] }, { key: 'ru', label: lang() === 'en' ? 'PC · Russian' : 'ПК · Русскоязычная', rows: window.RU_DATA || [] }, { key: 'console', label: lang() === 'en' ? 'Consoles' : 'Консоли', rows: window.CONSOLE_DATA || [] }];
    const out = [];
    const seen = new Set();
    sources.forEach((src) => src.rows.filter((row) => recordMatches(row, p)).forEach((row) => {
      Object.entries(row.det || {}).forEach(([cat, list]) => (list || []).forEach((d) => {
        const key = (src.key === 'console' ? 'c|' : 'p|') + cat + '|' + (d.l || '');
        if (seen.has(key)) return;
        seen.add(key);
        out.push({ cat, source: src.label, level: d.l || '', place: d.p || 0, pts: d.pts || 0, t: d.t || 0, url: d.w || d.v || '', world: src.key !== 'console' });
      }));
    }));
    const catIndex = (cat) => { const i = CAT_ORDER.indexOf(cat); return i < 0 ? 99 : i; };
    return out.sort((a, b) => catIndex(a.cat) - catIndex(b.cat) || (a.place || 9999) - (b.place || 9999) || b.pts - a.pts);
  }
  function catLabel(cat, level) { const base = (CAT_NAMES[cat] || [cat, cat])[lang() === 'en' ? 1 : 0]; return level ? `${base}: ${level}` : base; }

  function card(p) {
    const d = defaultDraft(p);
    const w = el('article', 'pf-card' + (d.card_style === 'glass' ? ' style-glass' : ''));
    w.style.setProperty('--pf', hex(d.accent));
    if (d.name_color) w.style.setProperty('--pf-name', hex(d.name_color, '#f0f1f4'));
    if (d.username_color) w.style.setProperty('--pf-user', hex(d.username_color, '#a3a8b3'));
    w.style.setProperty('--pf-font', fontById(d.display_font).css);
    if (ANIMATIONS.some((a) => a.id === d.profile_animation) && d.profile_animation !== 'none') w.classList.add('fx-' + d.profile_animation);
    if (PARTICLES.some((x) => x.id === d.particle_effect) && d.particle_effect !== 'none') w.classList.add('fx-' + d.particle_effect);
    w.append(el('div', 'pf-card-fx'));

    const ban = el('div', 'pf-banner'); ban.style.background = bannerCss(d);
    const fallback = el('div', 'pf-banner-fallback'); fallback.style.background = bannerCss(d); ban.append(fallback);
    if (httpsUrl(d.banner_url)) { const i = el('img', 'pf-banner-img'); i.src = d.banner_url; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => i.remove(); ban.append(i); }
    ban.append(el('div', 'pf-banner-shade'));

    const head = el('div', 'pf-head');
    const ava = el('div', 'pf-ava frame-' + frameById(d.frame).id);
    const inner = el('div', 'pf-ava-in');
    if (httpsUrl(d.avatar_url)) { const i = el('img'); i.src = d.avatar_url; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => { i.remove(); inner.textContent = (p.display_name || p.username || '?').charAt(0).toUpperCase(); }; inner.append(i); }
    else inner.textContent = (p.display_name || p.username || '?').charAt(0).toUpperCase();
    ava.append(inner);

    const ti = el('div', 'pf-titles');
    ti.append(el('h1', 'pf-name', p.display_name || p.username || '—'));
    const user = el('span', 'pf-user', '@' + (p.username || '—'));
    const fl = flagUrl(d.country_code); if (fl) { const im = el('img', 'pf-country-flag'); im.src = fl; im.alt = countryName(d.country_code); im.onerror = () => im.remove(); user.append(im); }
    user.append(el('span', null, countryName(d.country_code)));
    ti.append(user);
    if (d.title) ti.append(el('span', 'pf-title-badge', d.title));
    head.append(ava, ti);

    const bdBadges = el('div', 'pf-badges');
    (p.badges || []).forEach((b) => bdBadges.append(el('span', 'pf-badge', BADGES[b] ? BADGES[b][lang() === 'en' ? 1 : 0] : b)));
    if (bdBadges.children.length) head.append(bdBadges);

    const body = el('div', 'pf-body');

    const overview = el('div', 'pf-pane-overview');
    const bio = el('p', 'pf-bio', p.bio || tr('empty')); if (!p.bio) bio.classList.add('muted'); overview.append(bio);
    const recs = collectRecords(p);
    const st = el('div', 'pf-stats'); const pt = points(p);
    const s1 = el('div', 'pf-stat'); s1.append(el('span', 'pf-stat-l', tr('pts')), el('b', null, pt ? String(pt.pts) : '—'), el('small', null, pt ? tr('world') + ' · #' + pt.place : tr('noPts'))); st.append(s1);
    if (p.src_name) {
      const s2 = el('a', 'pf-stat pf-link');
      s2.href = 'https://www.speedrun.com/user/' + encodeURIComponent(p.src_name);
      s2.target = '_blank'; s2.rel = 'noopener';
      s2.append(el('span', 'pf-stat-l', 'speedrun.com' + (p.src_verified ? ' ✓' : '')), el('b', null, p.src_name), el('small', null, p.src_verified ? tr('verified') : tr('unverified')));
      st.append(s2);
    }
    const socBlock = socialsBlock(p);
    if (socBlock) { overview.append(socBlock); overview.classList.add('has-socials'); }
    overview.append(st);
    if (p.created_at) overview.append(el('p', 'pf-since', tr('since') + new Date(p.created_at).toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ru-RU')));

    const records = el('div', 'pf-pane-records'); records.hidden = d.show_records === false; records.append(el('h3', 'pf-section-title', tr('records')));
    const list = el('div', 'pf-records');
    if (!recs.length) list.append(el('p', 'pf-bio muted', tr('noRecords')));
    recs.forEach((r) => {
      const hasUrl = /^https:\/\//i.test(r.url);
      const row = hasUrl ? el('a', 'pf-record') : el('div', 'pf-record');
      if (hasUrl) { row.href = r.url; row.target = '_blank'; row.rel = 'noopener'; row.setAttribute('aria-label', tr('openRun')); }
      const main = el('span', 'pf-record-main');
      main.append(el('span', 'pf-record-cat', catLabel(r.cat, r.level)), el('span', 'pf-record-src', r.source + (hasUrl ? ' ↗' : '')));
      row.append(main, el('span', 'pf-record-place', r.place ? '#' + r.place : '—'), el('span', 'pf-record-pts', '+' + (Number.isInteger(r.pts) ? r.pts : Number(r.pts || 0).toFixed(1))));
      list.append(row);
    });
    records.append(list);

    body.append(overview, records);
    w.append(ban, head, body);
    const s1n = stickerNode(d.sticker_1, 'pf-sticker-1'); if (s1n) w.append(s1n);
    const s2n = stickerNode(d.sticker_2, 'pf-sticker-2'); if (s2n) w.append(s2n);
    return w;
  }

  function field(label, input, note) { const f = el('label', 'pf-field'); f.append(typeof label === 'string' ? el('span', null, label) : label, input); if (note) f.append(el('small', null, note)); return f; }
  function refreshPreview() { const slot = document.getElementById('pf-card-slot'); if (slot) slot.replaceChildren(card(draft)); }
  function markSelected(container, key, value) { container.querySelectorAll('[data-value]').forEach((b) => b.classList.toggle('selected', b.dataset.value === String(value))); }
  function ensureModal() { if (modal) return modal; modal = document.createElement('dialog'); modal.className = 'pf-modal'; document.body.append(modal); modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); }); return modal; }
  function openPicker(type) {
    const m = ensureModal(); const shell = el('div', 'pf-modal-shell'); const head = el('div', 'pf-modal-head'); const title = el('h2', 'pf-modal-title');
    const close = el('button', 'pf-modal-close'); close.type = 'button'; close.setAttribute('aria-label', tr('close')); close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'; close.addEventListener('click', () => m.close());
    head.append(title, close); const grid = el('div', 'pf-option-grid'); shell.append(head, grid); m.replaceChildren(shell);
    const add = (label, preview, selected, onSelect) => { const b = el('button', 'pf-option' + (selected ? ' selected' : '')); b.type = 'button'; b.append(preview, el('span', null, label)); b.addEventListener('click', () => { onSelect(); refreshEditorSelections(); m.close(); }); grid.append(b); };
    const ini = (draft.display_name || draft.username || '?').charAt(0).toUpperCase();
    if (type === 'frames') { title.textContent = tr('frame'); FRAMES.forEach((f) => { const p = el('span', 'pf-ava pf-ava-mini frame-' + f.id); p.style.setProperty('--pf', hex(draft.accent)); const pin = el('span', 'pf-ava-in'); if (httpsUrl(draft.avatar_url)) { const im = el('img'); im.src = draft.avatar_url; im.alt = ''; im.referrerPolicy = 'no-referrer'; im.onerror = () => { im.remove(); pin.textContent = ini; }; pin.append(im); } else pin.textContent = ini; p.append(pin); add(optionName(f), p, draft.frame === f.id, () => { draft.frame = f.id; refreshPreview(); }); }); }
    if (type === 'banners') { title.textContent = tr('banner'); BANNERS.forEach((b) => { const p = el('span', 'pf-option-preview banner'); p.style.background = b.css; add(optionName(b), p, draft.banner_preset === b.id, () => { draft.banner_preset = b.id; refreshPreview(); }); }); }
    if (type === 'accents') { title.textContent = tr('accent'); SWATCHES.forEach((c) => { const p = el('span', 'pf-option-preview swatch'); p.style.background = c; add(c, p, hex(draft.accent) === c, () => { draft.accent = c; refreshPreview(); }); }); }
    if (type === 'fonts') { title.textContent = tr('font'); grid.classList.add('wide'); FONTS.forEach((f) => { const p = el('span', 'pf-option-preview font', draft.display_name || draft.username || 'Aa'); p.style.fontFamily = f.css; add(f.label, p, draft.display_font === f.id, () => { draft.display_font = f.id; refreshPreview(); }); }); }
    if (!m.open) m.showModal();
  }
  function refreshEditorSelections() { document.querySelectorAll('[data-picker-group]').forEach((g) => markSelected(g, g.dataset.pickerGroup, draft[g.dataset.pickerGroup])); }

  function editor() {
    const box = el('section', 'pf-edit');
    box.append(el('h2', 'pf-edit-title', canModerate() && shown && own.id !== shown.id ? tr('adminEdit') : tr('customize')));
    if (canModerate() && shown && own.id !== shown.id) box.append(el('p', 'pf-hint', tr('adminHint')));
    const tabs = el('div', 'pf-edit-tabs'); tabs.setAttribute('role', 'tablist');
    [['profile', tr('profileTab')], ['appearance', tr('appearance')], ['colors', tr('colors')], ['effects', tr('effects')]].forEach(([id, label]) => { const b = el('button', 'pf-edit-tab', label); b.type = 'button'; b.dataset.tab = id; b.classList.toggle('active', editTab === id); b.setAttribute('aria-selected', editTab === id); b.addEventListener('click', () => { editTab = id; render(false, true); }); tabs.append(b); });
    box.append(tabs);
    const pane = el('div', 'pf-edit-pane');
    const bind = (input, key, max) => { input.value = draft[key] || ''; if (max) input.maxLength = max; input.addEventListener('input', () => { draft[key] = input.value; refreshPreview(); }); return input; };
    const bindColor = (input, key, fallback) => { input.type = 'color'; input.className = 'pf-color-input'; input.value = hex(draft[key], fallback); input.addEventListener('input', () => { draft[key] = input.value; refreshPreview(); }); return input; };

    if (editTab === 'profile') {
      pane.append(field(tr('name'), bind(el('input'), 'display_name', 40)));
      pane.append(field(tr('username'), bind(el('input'), 'username', 24)));
      const ta = el('textarea'); ta.rows = 4; bind(ta, 'bio', 500); const counter = el('span', 'pf-counter', `${Array.from(draft.bio || '').length}/500 ${tr('chars')}`); ta.addEventListener('input', () => { const n = Array.from(ta.value).length; counter.textContent = `${n}/500 ${tr('chars')}`; counter.classList.toggle('limit', n >= 500); }); const row = el('div', 'pf-char-row'); row.append(el('span', null, tr('bio')), counter); pane.append(field(row, ta));
      const srcInput = bind(el('input'), 'src_name', 40);
      const srcNote = el('small', 'pf-src-note');
      const syncSrcNote = () => {
        const hit = boardRowFor(draft.src_name);
        srcNote.textContent = draft.src_name ? (hit ? `${tr('srcFound')}: ${hit.points} ${tr('pts').toLowerCase()}` : tr('srcNotFound')) : '';
      };
      srcInput.addEventListener('input', () => { draft.src_id = ''; if (normId(draft.src_name) !== normId(shown.src_name)) draft.src_verified = false; syncSrcNote(); refreshPreview(); });
      syncSrcNote();
      const srcWrap = field(tr('src'), srcInput);
      srcWrap.append(srcNote);
      pane.append(srcWrap);
      if (draft.src_name) {
        if (draft.src_verified) {
          pane.append(el('p', 'pf-verify-ok', '✓ ' + tr('verified') + ' · ' + tr('verifyResetHint')));
        } else if (canModerate()) {
          const vsw = el('label', 'pf-switch'); const vcb = el('input'); vcb.type = 'checkbox'; vcb.checked = draft.src_verified === true;
          vcb.addEventListener('change', () => { draft.src_verified = vcb.checked; });
          const vtx = el('span', 'pf-switch-text'); vtx.append(el('b', null, tr('verifyAdmin')), el('small', null, tr('verifyAdminHint'))); vsw.append(vcb, el('span', 'pf-switch-track'), vtx); pane.append(vsw);
        } else if (own && shown && own.id === shown.id) {
          const vb = el('button', 'pf-more-btn', tr('verifyBtn')); vb.type = 'button';
          vb.addEventListener('click', async () => {
            const url = new URL(location.href); url.search = '';
            const req = `LN1HUB speedrun.com verification: ${url.origin}${url.pathname}?u=${encodeURIComponent(shown.username)} (${shown.display_name || shown.username}) -> https://www.speedrun.com/user/${encodeURIComponent(draft.src_name)}`;
            try { await navigator.clipboard.writeText(req); notice = tr('verifyCopied'); } catch (e) { notice = req; }
            render(false, true);
          });
          const vhint = el('div', 'pf-verify-box'); vhint.append(el('p', 'pf-hint', tr('verifyHint') + ' ' + tr('verifyResetHint')), vb); pane.append(vhint);
        }
      }
      const titleInput = el('input'); titleInput.value = draft.title || ''; titleInput.maxLength = 48; titleInput.disabled = !canModerate(); if (canModerate()) titleInput.addEventListener('input', () => { draft.title = titleInput.value; refreshPreview(); }); pane.append(field(tr('title'), titleInput, canModerate() ? '' : tr('titleNote')));
      if (canModerate()) {
        const roleSel = el('select');
        [['user', tr('roleUser')], ['mod', tr('roleMod')], ['admin', tr('roleAdmin')]].forEach(([val, label]) => { const o = el('option', null, label); o.value = val; roleSel.append(o); });
        roleSel.value = ['user', 'mod', 'admin'].includes(draft.role) ? draft.role : 'user';
        roleSel.addEventListener('change', () => { draft.role = roleSel.value; });
        pane.append(field(tr('role'), roleSel));
      }
      const sel = el('select'); COUNTRIES.forEach(([code, name]) => { const o = el('option', null, code ? `${code} — ${name}` : tr('noCountry')); o.value = code; sel.append(o); }); sel.value = draft.country_code || ''; sel.addEventListener('change', () => { draft.country_code = sel.value; refreshPreview(); }); pane.append(field(tr('country'), sel));
      const sw = el('label', 'pf-switch'); const cb = el('input'); cb.type = 'checkbox'; cb.checked = draft.show_records !== false; cb.addEventListener('change', () => { draft.show_records = cb.checked; refreshPreview(); });
      const tx = el('span', 'pf-switch-text'); tx.append(el('b', null, tr('showRecords')), el('small', null, tr('showRecordsHint'))); sw.append(cb, el('span', 'pf-switch-track'), tx); pane.append(sw);

      const socBox = el('div', 'pf-socials-edit');
      socBox.append(el('h3', 'pf-socials-edit-title', tr('socials')));
      socBox.append(el('p', 'pf-hint', tr('socialsHint')));
      SOCIALS.forEach((s) => {
        const input = el('input');
        input.type = 'text';
        input.maxLength = 120;
        input.placeholder = s.ph;
        input.value = (draft.socials && draft.socials[s.id]) || '';
        const note = el('small', 'pf-social-note');
        const sync = () => {
          const raw = input.value.trim();
          if (!draft.socials) draft.socials = {};
          draft.socials[s.id] = raw;
          const norm = parseSocial(s.id, raw);
          const bad = !!raw && !norm;
          input.classList.toggle('invalid', bad);
          note.classList.toggle('bad', bad);
          note.textContent = bad ? tr('socialBad') : (norm ? '✓ ' + (s.copy ? norm : socialText(s.id, norm)) : (s.hint[lang()] || ''));
          refreshPreview();
        };
        input.addEventListener('input', sync);
        note.textContent = s.hint[lang()] || '';
        const f = field(s.label, input);
        f.append(note);
        socBox.append(f);
      });
      pane.append(socBox);
    }

    if (editTab === 'appearance') {
      const bn = el('div', 'pf-field'); bn.append(el('span', null, tr('banner'))); const bg = el('div', 'pf-presets'); bg.dataset.pickerGroup = 'banner_preset';
      BANNERS.slice(0, 8).forEach((b) => { const btn = el('button', 'pf-preset'); btn.type = 'button'; btn.style.background = b.css; btn.title = optionName(b); btn.dataset.value = b.id; btn.setAttribute('aria-label', optionName(b)); btn.addEventListener('click', () => { draft.banner_preset = b.id; refreshPreview(); markSelected(bg, 'banner_preset', b.id); }); bg.append(btn); });
      const moreB = el('button', 'pf-more-btn', tr('more')); moreB.type = 'button'; moreB.addEventListener('click', () => openPicker('banners')); bg.append(moreB); bn.append(bg); pane.append(bn);
      pane.append(field(tr('bannerUrl'), bind(el('input'), 'banner_url')));
      const style = el('div', 'pf-field'); style.append(el('span', null, tr('background'))); const seg = el('div', 'pf-frames'); seg.dataset.pickerGroup = 'card_style';
      [{ id: 'default', label: tr('defaultStyle') }, { id: 'glass', label: tr('glassStyle') }].forEach((o) => { const b = el('button', 'pf-frame-b', o.label); b.type = 'button'; b.dataset.value = o.id; b.addEventListener('click', () => { draft.card_style = o.id; refreshPreview(); markSelected(seg, 'card_style', o.id); }); seg.append(b); }); style.append(seg); pane.append(style);
      pane.append(field(tr('avatar'), bind(el('input'), 'avatar_url')));
      const fr = el('div', 'pf-field'); fr.append(el('span', null, tr('frame'))); const fl = el('div', 'pf-frames'); fl.dataset.pickerGroup = 'frame';
      FRAMES.slice(0, 8).forEach((f) => { const b = el('button', 'pf-frame-b', optionName(f)); b.type = 'button'; b.dataset.value = f.id; b.addEventListener('click', () => { draft.frame = f.id; refreshPreview(); markSelected(fl, 'frame', f.id); }); fl.append(b); });
      const moreF = el('button', 'pf-more-btn', tr('more')); moreF.type = 'button'; moreF.addEventListener('click', () => openPicker('frames')); fl.append(moreF); fr.append(fl); pane.append(fr);
      const stIn = (k) => { const i = bind(el('input'), k, 300); i.addEventListener('change', () => { draft[k] = normSticker(i.value); i.value = draft[k]; refreshPreview(); }); return i; };
      pane.append(field(tr('sticker1'), stIn('sticker_1')), field(tr('sticker2'), stIn('sticker_2')));
    }

    if (editTab === 'colors') {
      const acc = el('div', 'pf-field'); acc.append(el('span', null, tr('accent'))); const row = el('div', 'pf-swatches'); row.dataset.pickerGroup = 'accent';
      SWATCHES.slice(0, 10).forEach((c) => { const b = el('button', 'pf-sw'); b.type = 'button'; b.style.background = c; b.dataset.value = c; b.setAttribute('aria-label', c); b.addEventListener('click', () => { draft.accent = c; refreshPreview(); markSelected(row, 'accent', c); }); row.append(b); });
      const moreA = el('button', 'pf-more-btn', tr('more')); moreA.type = 'button'; moreA.addEventListener('click', () => openPicker('accents')); row.append(moreA);
      const color = bindColor(el('input'), 'accent', '#f2c230'); row.append(color); acc.append(row); pane.append(acc);

      const nameColorInput = bindColor(el('input'), 'name_color', '#f0f1f4'); const clearName = el('button', 'pf-more-btn', tr('defaultColor')); clearName.type = 'button'; clearName.addEventListener('click', () => { draft.name_color = ''; nameColorInput.value = '#f0f1f4'; refreshPreview(); }); const nc = el('div', 'pf-field'); nc.append(el('span', null, tr('nameColor'))); const nRow = el('div', 'pf-swatches'); nRow.append(nameColorInput, clearName); nc.append(nRow); pane.append(nc);
      const userColorInput = bindColor(el('input'), 'username_color', '#a3a8b3'); const clearUser = el('button', 'pf-more-btn', tr('defaultColor')); clearUser.type = 'button'; clearUser.addEventListener('click', () => { draft.username_color = ''; userColorInput.value = '#a3a8b3'; refreshPreview(); }); const uc = el('div', 'pf-field'); uc.append(el('span', null, tr('usernameColor'))); const uRow = el('div', 'pf-swatches'); uRow.append(userColorInput, clearUser); uc.append(uRow); pane.append(uc);

      const gr = el('div', 'pf-field'); gr.append(el('span', null, tr('gradient'))); const gp = el('div', 'pf-gradient-presets'); gp.dataset.pickerGroup = 'banner_preset';
      GRADIENTS.forEach((g) => { const b = el('button', 'pf-preset'); b.type = 'button'; b.title = optionName(g); b.setAttribute('aria-label', optionName(g)); b.dataset.value = 'custom:' + g.id; b.style.background = `linear-gradient(${g.angle}deg, ${g.from}, ${g.to})`; b.addEventListener('click', () => { draft.banner_preset = 'custom'; draft.banner_gradient = { from: g.from, to: g.to, angle: g.angle }; refreshPreview(); markSelected(gp, 'banner_preset', 'custom:' + g.id); }); gp.append(b); }); gr.append(gp);
      const gd = draft.banner_gradient && typeof draft.banner_gradient === 'object' ? draft.banner_gradient : { from: '#ff8a3d', to: '#6b1f8c', angle: 135 };
      const custom = el('div', 'pf-gradient-custom'); const preview = el('span', 'pf-gradient-preview'); const from = bindColor(el('input'), 'gradient_from', gd.from); const to = bindColor(el('input'), 'gradient_to', gd.to); const angle = el('input'); angle.type = 'range'; angle.min = 0; angle.max = 360; angle.value = Number(gd.angle) || 135; const angleVal = el('span', 'pf-angle-val', angle.value + '°');
      const syncGradient = () => { draft.banner_preset = 'custom'; draft.banner_gradient = { from: from.value, to: to.value, angle: Number(angle.value) || 135 }; preview.style.background = gradientCss(draft.banner_gradient); angleVal.textContent = angle.value + '°'; refreshPreview(); };
      from.addEventListener('input', syncGradient); to.addEventListener('input', syncGradient); angle.addEventListener('input', syncGradient); const chip = (label, input) => { const w = el('label', 'pf-grad-chip'); w.append(input, el('span', null, label)); return w; };
      const cols = el('div', 'pf-grad-colors'); cols.append(chip(tr('from'), from), chip(tr('to'), to));
      const ang = el('div', 'pf-grad-angle'); ang.append(el('span', null, tr('angle')), angle, angleVal);
      custom.append(preview, cols, ang); preview.style.background = gradientCss(gd); gr.append(custom); pane.append(gr);
    }

    if (editTab === 'effects') {
      const font = el('div', 'pf-field'); font.append(el('span', null, tr('font'))); const fg = el('div', 'pf-font-grid'); fg.dataset.pickerGroup = 'display_font';
      FONTS.slice(0, 4).forEach((f) => { const b = el('button', 'pf-frame-b', f.label); b.type = 'button'; b.style.fontFamily = f.css; b.dataset.value = f.id; b.addEventListener('click', () => { draft.display_font = f.id; refreshPreview(); markSelected(fg, 'display_font', f.id); }); fg.append(b); });
      const moreFonts = el('button', 'pf-more-btn', tr('more')); moreFonts.type = 'button'; moreFonts.addEventListener('click', () => openPicker('fonts')); fg.append(moreFonts); font.append(fg); pane.append(font);
      const mkSelect = (label, key, list) => { const sel = el('select'); list.forEach((o) => { const op = el('option', null, tr(o.key)); op.value = o.id; sel.append(op); }); sel.value = draft[key] || 'none'; sel.addEventListener('change', () => { draft[key] = sel.value; refreshPreview(); }); return field(label, sel); };
      pane.append(mkSelect(tr('animation'), 'profile_animation', ANIMATIONS), mkSelect(tr('particles'), 'particle_effect', PARTICLES));
    }

    box.append(pane);
    const msg = el('p', 'pf-msg'); msg.id = 'pf-msg'; msg.textContent = notice;
    const save = el('button', 'pf-save', tr('save')); save.type = 'button'; save.addEventListener('click', doSave);
    box.append(msg, save);
    requestAnimationFrame(refreshEditorSelections);
    return box;
  }

  function render(animate = false, forceEditor = false) {
    if (!shown) return;
    const canEdit = canEditShown();
    const sig = [shown.id, own && own.id, editing, canEdit, lang()].join('|');
    const existing = root.querySelector(':scope > .pf-layout');
    if (existing && !animate && sig === lastSig && !forceEditor) {
      existing.classList.remove('animate');
      const slot = existing.querySelector('#pf-card-slot'); if (slot) slot.replaceChildren(card(editing ? draft : shown));
      return;
    }
    lastSig = sig;
    const wrap = el('div', 'pf-layout' + (editing ? ' editing' : '') + (animate && !initialRendered ? ' animate' : ''));
    const left = el('div', 'pf-left');
    if (canEdit) {
      const top = el('div', 'pf-bar'); const b = el('button', 'pf-edit-btn', editing ? tr('done') : tr('edit')); b.type = 'button';
      b.addEventListener('click', () => { editing = !editing; draft = editing ? defaultDraft(shown) : null; notice = ''; render(false, true); });
      top.append(b); if (editing) top.append(el('span', 'pf-hint', tr('preview'))); left.append(top);
    }
    const slot = el('div'); slot.id = 'pf-card-slot'; slot.append(card(editing ? draft : shown)); left.append(slot);
    if (!editing && (shown.src_name || shown.src_id)) {
      const chartsKey = [shown.id, shown.src_id || '', shown.src_name || '', shown.accent || '', lang()].join('|');
      if (!profileCharts || profileCharts.key !== chartsKey) {
        const histPanel = el('div', 'pf-history-panel');
        histPanel.style.setProperty('--pf', hex(shown.accent || '#f2c230'));
        if (window.LNProfileHistory) window.LNProfileHistory.mount(histPanel, shown);
        const piePanel = el('div', 'pf-pie-panel');
        piePanel.style.setProperty('--pf', hex(shown.accent || '#f2c230'));
        if (window.LNProfilePie) window.LNProfilePie.mount(piePanel, shown);
        const duoPanel = el('div', 'pfe-duo');
        const rankPanel = el('div', 'pfe-card');
        rankPanel.style.setProperty('--pf', hex(shown.accent || '#f2c230'));
        const achPanel = el('div', 'pfe-card');
        achPanel.style.setProperty('--pf', hex(shown.accent || '#f2c230'));
        duoPanel.append(rankPanel, achPanel);
        const recentPanel = el('div', 'pfe-recent');
        recentPanel.style.setProperty('--pf', hex(shown.accent || '#f2c230'));
        if (window.LNProfileExtras) {
          window.LNProfileExtras.renderRank(rankPanel, shown);
          window.LNProfileExtras.renderAchievements(achPanel, shown);
          window.LNProfileExtras.renderRecent(recentPanel, shown);
        }
        profileCharts = { key: chartsKey, histPanel, piePanel, duoPanel, recentPanel };
      }
      left.append(profileCharts.duoPanel, profileCharts.histPanel, profileCharts.piePanel, profileCharts.recentPanel);
    }
    wrap.append(left);
    if (canEdit && editing) wrap.append(editor());
    root.replaceChildren(wrap); initialRendered = true;
  }

  async function doSave() {
    const msg = document.getElementById('pf-msg'); const d = draft; const target = shown;
    if (!msg || !target) return;
    if (!/^[A-Za-z0-9_.-]{3,24}$/.test(d.username || '')) { msg.textContent = tr('bad'); return; }
    for (const k of ['avatar_url', 'banner_url']) if (d[k] && !httpsUrl(d[k])) { msg.textContent = tr('https'); return; }
    for (const k of ['sticker_1', 'sticker_2']) if (d[k] && /^(https?:)?\/\//i.test(d[k]) && !httpsUrl(d[k])) { msg.textContent = tr('https'); return; }
    if (d.country_code && !COUNTRIES.some((c) => c[0] === d.country_code)) d.country_code = '';
    const newSrcName = cleanText(d.src_name, 40) || null;
    const srcChanged = normId(newSrcName) !== normId(target.src_name);
    const hit = boardRowFor(newSrcName);
    const patch = { username: d.username, display_name: cleanText(d.display_name, 40) || null, bio: cleanText(d.bio, 500) || null, src_name: newSrcName, src_id: newSrcName ? (hit && hit.sid ? hit.sid : (srcChanged ? null : target.src_id || null)) : null, src_verified: srcChanged ? false : !!target.src_verified, country_code: d.country_code || null, accent: hex(d.accent), banner_preset: d.banner_preset === 'custom' || BANNERS.some((b) => b.id === d.banner_preset) ? d.banner_preset : 'dark', frame: frameById(d.frame).id, card_style: d.card_style === 'glass' ? 'glass' : 'default', banner_url: d.banner_url || null, avatar_url: d.avatar_url || null, banner_gradient: d.banner_preset === 'custom' ? (d.banner_gradient || null) : null, name_color: d.name_color ? hex(d.name_color, '#f0f1f4') : null, username_color: d.username_color ? hex(d.username_color, '#a3a8b3') : null, display_font: fontById(d.display_font).id, show_records: d.show_records !== false, sticker_1: normSticker(cleanText(d.sticker_1, 300)) || null, sticker_2: normSticker(cleanText(d.sticker_2, 300)) || null, profile_animation: ANIMATIONS.some((a) => a.id === d.profile_animation) ? d.profile_animation : 'none', particle_effect: PARTICLES.some((p) => p.id === d.particle_effect) ? d.particle_effect : 'none' };
    const socials = {};
    for (const s of SOCIALS) {
      const raw = String((d.socials && d.socials[s.id]) || '').trim();
      if (!raw) continue;
      const norm = parseSocial(s.id, raw);
      if (!norm) { msg.textContent = tr('socialBad') + ' — ' + s.label; return; }
      socials[s.id] = norm;
    }
    patch.socials = socials;
    if (canModerate()) { patch.title = cleanText(d.title, 48) || null; patch.role = ['user', 'mod', 'admin'].includes(d.role) ? d.role : 'user'; if (!srcChanged) patch.src_verified = d.src_verified === true; }
    shown = { ...shown, ...patch };
    if (own && own.id === target.id) { own = { ...own, ...patch }; if (window.LNAuth) window.LNAuth.setProfile(own); }
    notice = tr('saved');
    if (target.id === (own && own.id) && new URLSearchParams(location.search).get('u')) history.replaceState(null, '', 'profile.html?u=' + encodeURIComponent(patch.username));
    render(false, true);

    const { data: updated, error } = await sb.from('profiles').update(patch).eq('id', target.id).select('id');
    if (error || !updated || !updated.length) {
      shown = target;
      if (own && own.id === target.id) { own = { ...target }; if (window.LNAuth) window.LNAuth.setProfile(own); }
      const m = (error && error.message) || '';
      notice = !error ? tr('noPerm') : (/socials/i.test(m) ? tr('migrationV11') : (/src_id|src_verified/i.test(m) ? tr('migrationV3') : (/column|schema|find column/i.test(m) ? tr('migration') : (error.code === '23505' ? (/profiles_src_id_key|src_id/i.test(m) ? tr('srcTaken') : tr('taken')) : tr('err') + m))));
      render(false, true);
    }
  }

  function loginView() { const b = el('div', 'pf-empty'); b.append(el('p', null, tr('login'))); const btn = el('button', 'pf-save', tr('loginBtn')); btn.type = 'button'; btn.addEventListener('click', () => window.LNAuth && window.LNAuth.login()); b.append(btn); root.replaceChildren(b); }
  function currentMe() { return (window.LNAuth && window.LNAuth.session()) || null; }
  function applyOwn(p) { if (!p || !me) return; own = p; const viewingOther = !!new URLSearchParams(location.search).get('u'); if (!viewingOther && !editing && (!shown || shown.id === p.id)) { shown = p; render(false); } }
  function renderFromCache() { try { const m = currentMe(); if (!m) return false; const u = new URLSearchParams(location.search).get('u'); if (u) return false; const row = window.LNAuth && window.LNAuth.profileCache ? window.LNAuth.profileCache() : null; if (row && row.id === m.user.id) { me = m; own = row; shown = row; render(true); return true; } } catch (e) {} return false; }
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

  async function init() {
    const fail = (m) => {
      const box = el('div', 'pf-empty');
      box.append(el('p', null, tr('err') + m));
      const b = el('button', 'pf-save', tr('retry')); b.type = 'button'; b.addEventListener('click', () => location.reload()); box.append(b);
      root.replaceChildren(box);
    };
    const timer = setTimeout(() => { if (!shown && !document.querySelector('.pf-layout') && !document.querySelector('.pf-empty')) fail('timeout'); }, 12000);
    try { await init2(); } catch (e) { fail(e && e.message ? e.message : String(e)); }
    clearTimeout(timer);
  }
  async function init2() {
    sb = await (window.LNAuth ? window.LNAuth.ready : Promise.resolve(null)); if (!sb) { root.replaceChildren(el('p', 'pf-empty', tr('err') + 'supabase')); return; }
    const u = new URLSearchParams(location.search).get('u'); me = currentMe();
    const cachedOwn = window.LNAuth.profileCache ? window.LNAuth.profileCache() : null;
    if (me && cachedOwn && cachedOwn.id === me.user.id) own = cachedOwn;
    if (u) {
      const pub = window.LNAuth.publicSb ? (window.LNAuth.publicSb() || sb) : sb;
      let r = null;
      for (let a = 1; a <= 2; a++) {
        try { r = await withTimeout(pub.from('profiles').select('*').eq('username', u).maybeSingle(), 15000); if (!r.error) break; } catch (e) {}
      }
      if (!r || r.error) { root.replaceChildren(el('p', 'pf-empty', tr('err') + 'timeout')); return; }
      shown = r.data;
      if (!shown) { root.replaceChildren(el('p', 'pf-empty', tr('notFound'))); return; }
      render(true); return;
    }
    if (me) {
      const cachedRow = window.LNAuth.profileCache ? window.LNAuth.profileCache() : null;
      if (cachedRow && cachedRow.id === me.user.id) { own = cachedRow; shown = cachedRow; render(true); } else renderFromCache();
      await window.LNAuth.reloadProfile();
      if (window.LNAuth.profile()) applyOwn(window.LNAuth.profile());
      else if (!shown) root.replaceChildren(el('p', 'pf-empty', tr('noRow')));
      return;
    }
    loginView();
  }

  if (window.LNAuth) window.LNAuth.onChange(() => {
    const s = window.LNAuth.session();
    if (s) {
      const prevUid = me && me.user && me.user.id;
      me = s;
      const p = window.LNAuth.profile() || (s.__cached ? window.LNAuth.profileCache() : null);
      if (p) applyOwn(p);
      if (!prevUid && !new URLSearchParams(location.search).get('u')) window.LNAuth.reloadProfile();
      return;
    }
    if (!window.LNAuth.isBootstrapped()) return;
    if (me) { me = null; own = null; if (!editing) { shown = null; if (!new URLSearchParams(location.search).get('u')) loginView(); } }
  });
  let uid; if (window.LNAuth) window.LNAuth.onChange(() => { const c = window.LNAuth.session(); const id = c ? c.user.id : null; if (uid === undefined) { uid = id; return; } if (id !== uid) location.reload(); });
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-lang]')) setTimeout(() => (shown ? render(false, true) : (!me && !new URLSearchParams(location.search).get('u') && loginView())), 80); });
  renderFromCache(); init();
})();
