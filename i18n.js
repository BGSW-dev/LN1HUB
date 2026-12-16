const TRANSLATIONS = {
  ru: {
    nav_home: "Главная", nav_news: "Новости",
    nav_lb: "Лидерборд", nav_kb: "База Знаний", nav_hall: "Зал славы", nav_extra: "Дополнительно",
    nav_lb_desc: "Места и очки игроков", nav_kb_desc: "Термины, гайды, файлы", nav_hall_desc: "Игроки и история", nav_extra_desc: "Новости и анонсы",
    search_ph: "Поиск по сайту", back: "На главную",
    footer_tg: "ТГК", footer_discord: "Дискорд",

    home_hero_desc: "Дом сообщества спидраннеров Little Nightmares. Рекорды, знания и история — в одном месте.",
    home_card_lb: "Лучшие результаты сообщества",
    home_card_kb: "Термины, гайды и полезные файлы",
    home_card_hall: "Великие игроки и исторические события",
    home_card_news: "Последние обновления и анонсы",

    dash_top: "Топ игроков",
    dash_top_link: "Перейти к лидерборду →",
    dash_news: "Последние новости",
    dash_news_link: "Все новости →",

    discord_title: "Присоединяйся к нашему Discord!",
    discord_desc: "Общайся, следи за новостями и участвуй в жизни сообщества.",
    discord_btn: "Перейти →",

    news_title_page: "НОВОСТИ",
    news_subtitle: "Последние новости и обновления сообщества",
    news_categories: "Категории",
    news_all: "Все", news_empty: "Нет новостей в этой категории.", no_data: "Нет данных",

    kb_title: "База Знаний", kb_sub: "Здесь собрана вся нужная информация, чтобы начать спидранить. Гайды, объяснения — всё тут.",
    tab_terms: "Термины", tab_guides: "Гайды", tab_files: "Файлы",
    kb_quote: "",
    kb_terms_title: "Термины", kb_terms_sub: "Основные термины из мира Little Nightmares и спидран-сцены.", kb_terms_total: "Всего терминов:",
    kb_guides_title: "Гайды", kb_guides_sub: "Подробные руководства по прохождению и техникам.",
    kb_files_title: "Файлы", kb_files_sub: "Полезные файлы для спидраннеров.",
    files_autosplitters: "Автосплиттеры", files_layouts: "Лэйауты",
    kb2_search_ph: "Найти нужный гайд, файл или термин...",
    kb2_guides_desc: "Полные гайды, советы\nи прохождения",
    kb2_files_desc: "Полезные файлы, моды\nи ресурсы",
    kb2_terms_desc: "Правила, термины\nи полезная информация",
    kb2_rules_desc: "Глобальные правила\nи правила IL",
    kb2_soon: "Полные страницы раздела скоро появятся.",
    tm_crumb: "База Знаний",
    tm_search_ph: "Поиск по терминам...",
    tm_add: "Добавить термин", tm_edit: "Изменить термин", tm_term_name: "Название термина *", tm_slug: "Slug (ссылка, необязательно)",
    tm_alt_ru: "Подпись RU (необязательно)", tm_alt_en: "Подпись EN (необязательно)",
    tm_def_ru: "Определение RU *", tm_def_en: "Определение EN *",
    tm_body_ru: "Описание RU (абзацы с новой строки)", tm_body_en: "Описание EN (абзацы с новой строки)",
    tm_items_hint: "Доп. пункты: Название | Текст RU | Текст EN (каждый с новой строки, необязательно)",
    tm_order: "Порядок", tm_need_v8: "Примените supabase_migration_v8.sql в Supabase для управления терминами.",
    tm_import: "Импортировать стандартные термины в базу", tm_import_done: "Стандартные термины импортированы.", tm_delete_confirm: "Удалить этот термин?",
    tm_image: "Фото термина (необязательно — иначе по порядку)", tm_choose_img: "Выбрать фото",
    nw_all: "Все новости", nw_records: "Рекорды", nw_strategies: "Стратегии", nw_events: "События", nw_files: "Файлы", nw_mods: "Моды",
    nw_add: "Добавить новость", nw_edit: "Изменить новость", nw_empty: "Новостей пока нет.", nw_excerpt_ru: "Краткое описание RU",
    nw_excerpt_en: "Краткое описание EN", nw_body_ru: "Текст новости RU", nw_body_en: "Текст новости EN",
    nw_main_img: "Основное изображение", nw_extra_imgs: "Доп. изображения (можно несколько)", nw_extra_urls: "Или ссылки на доп. фото (каждая с новой строки)",
    nw_link_file: "Привязать файл из Базы Знаний (необязательно)", nw_no_file: "Без привязки к файлу",
    nw_links_hint: "Ссылки: Название | URL (каждая с новой строки, необязательно)", nw_links_title: "Полезные ссылки",
    nw_go_file: "Перейти к файлу", nw_date: "Дата публикации", nw_category: "Категория", nw_need_v10: "Примените supabase_migration_v10.sql в Supabase для управления новостями.",
    nw_delete_confirm: "Удалить эту новость?", nw_preview: "Предпросмотр",
    fl_all: "Все файлы", fl_splits: "Сплиты", fl_autosplitters: "Автосплиттеры", fl_trainers: "Трейнеры", fl_mods: "Моды", fl_other: "Другое",
    fl_community: "Speedrun Community", fl_search_ph: "Поиск по файлам...", fl_add: "Добавить файл", fl_empty: "Файлы пока не добавлены.",
    fl_upload_title: "Новый файл", fl_title_ru: "Название (RU)", fl_title_en: "Название (EN, необязательно)",
    fl_desc_ru: "Описание (RU)", fl_desc_en: "Описание (EN, необязательно)", fl_category: "Категория",
    fl_choose_file: "Выбрать файл", fl_select_file: "Нажми, чтобы выбрать файл (до 50 МБ)",
    fl_uploading: "Загрузка…", fl_cancel: "Отмена", fl_delete_confirm: "Удалить этот файл?",
    fl_need_v4: "Примените supabase_migration_v4.sql в Supabase для загрузки файлов.", fl_too_big: "Файл больше 50 МБ.",
    g_full_game: "Full Game", g_ils: "ILs", g_other: "Другое", g_add: "Добавить гайд", g_empty: "Гайды пока не добавлены.",
    g_upload_title: "Новый гайд", g_level: "Уровень", g_video_url: "Ссылка на видео (YouTube, Twitch, Rutube)",
    g_image_url: "Своя обложка (https://…, необязательно)", g_image_hint: "Для YouTube превью подставится автоматически.",
    g_save: "Сохранить", g_saving: "Сохранение…", g_watch: "Открыть на сайте", g_need_v5: "Примените supabase_migration_v5.sql в Supabase для добавления гайдов.", g_bad_url: "Укажите корректную ссылку https:// на видео.",
    g_author: "Автор (необязательно, например Nikko)", g_by: "Автор:",
    hf_add: "Добавить игрока", hf_year: "Год", hf_nick: "Ник игрока", hf_realname: "Полное имя (необязательно)",
    hf_avatar: "Аватарка (круг сверху)", hf_image: "Фото для карточки *", hf_order: "Порядок в году",
    hf_soon_profile: "Отдельный профиль Зала Славы скоро появится.", hf_empty: "Игроки пока не добавлены.",
    hf_need_v7: "Примените supabase_migration_v7.sql в Supabase для управления Залом Славы.", hf_choose_img: "Выбрать изображение",
    hf_add_year: "Добавить год", hf_edit_year: "Изменить год", hf_players_count: "Игроков в году", hf_player_n: "Игрок", hf_banner: "Баннер карточки",
    hf_delete_year: "Удалить год", hf_delete_year_confirm: "Удалить этот год вместе со всеми игроками?", hf_no_admin_db: "База не видит права администратора. Проверьте role = 'admin' в таблице profiles и выполните supabase_migration_v7.sql.",

    lb_title: "Лидерборд", lb_sub: "Очки по категориям: Any%, Any% Restricted, DLC и все IL (включая DLC).",
    lb_tab_ru: "Русскоязычная", lb_tab_world: "Мировая",
    th_rank: "#", th_player: "Игрок", th_total: "Сумма очков",

    hall_title: "Зал славы", hall_sub: "Известные игроки и исторические события комьюнити.",
    hall_players: "Игроки", hall_history: "История",
    hall_players_sub: "Те, кто оставил свой след в истории спидранов.", hall_history_sub: "Важные моменты в истории сообщества.", hall_empty: "Пока пусто",

    btn_info: "Доп. информация",
    modal_title: "Дополнительная информация",
    modal_p1: "Сайт разрабатывается одним человеком. Если вы нашли ошибку пишите в @GhhhostoBot в телеграмм, либо мне в дискорд - baki_drovosek.",
    modal_p2: "Если вы хотите чтобы я добавил ваш язык на сайт, пишите по тем же контактам, я добавлю любой.",
    modal_p3: "Если у вас есть идеи, смело предлагайте их. Этот сайт создан для комьюнити, так что каждый из вас может предложить что-то свое.",
    modal_p4: "ВЕСЬ английский перевод сделан переводчиком.",
    modal_ok: "Понятно",
    video_soon: "Видео скоро появится",
    download: "Скачать",
    data_not_loaded: "Данные не загружены. Запустите update_lb.py"
  },
  en: {
    nav_home: "Home", nav_news: "News",
    nav_lb: "Leaderboard", nav_kb: "Knowledge Base", nav_hall: "Hall of Fame", nav_extra: "Extras",
    nav_lb_desc: "Ranks and player points", nav_kb_desc: "Terms, guides, files", nav_hall_desc: "Players and history", nav_extra_desc: "News and announcements",
    search_ph: "Search the site", back: "Home",
    footer_tg: "TG", footer_discord: "Discord",

    home_hero_desc: "The home of the Little Nightmares speedrunning community. Records, knowledge and history — all in one place.",
    home_card_lb: "Best community results",
    home_card_kb: "Terms, guides and useful files",
    home_card_hall: "Great players and historical events",
    home_card_news: "Latest updates and announcements",

    dash_top: "Top Players",
    dash_top_link: "Go to leaderboard →",
    dash_news: "Latest news",
    dash_news_link: "All news →",

    discord_title: "Join our Discord!",
    discord_desc: "Chat, follow the news and participate in community life.",
    discord_btn: "Join →",

    news_title_page: "NEWS",
    news_subtitle: "Latest news and community updates",
    news_categories: "Categories",
    news_all: "All", news_empty: "No news in this category.", no_data: "No data",

    kb_title: "Knowledge Base", kb_sub: "All the necessary information to start speedrunning is collected here. Guides, explanations — everything is here.",
    tab_terms: "Terms", tab_guides: "Guides", tab_files: "Files",
    kb_quote: "",
    kb_terms_title: "Terms", kb_terms_sub: "Key terms from the world of Little Nightmares and the speedrun scene.", kb_terms_total: "Total terms:",
    kb_guides_title: "Guides", kb_guides_sub: "Detailed guides to the game and techniques.",
    kb_files_title: "Files", kb_files_sub: "Useful files for speedrunners.",
    files_autosplitters: "Autosplitters", files_layouts: "Layouts",
    kb2_search_ph: "Find a guide, file or term...",
    kb2_guides_desc: "Full guides, tips\nand walkthroughs",
    kb2_files_desc: "Useful files, mods\nand resources",
    kb2_terms_desc: "Rules, terms\nand useful information",
    kb2_rules_desc: "Global rules\nand IL rules",
    kb2_soon: "Full section pages are coming soon.",
    tm_crumb: "Knowledge Base",
    tm_search_ph: "Search terms...",
    tm_add: "Add term", tm_edit: "Edit term", tm_term_name: "Term name *", tm_slug: "Slug (link, optional)",
    tm_alt_ru: "Subtitle RU (optional)", tm_alt_en: "Subtitle EN (optional)",
    tm_def_ru: "Definition RU *", tm_def_en: "Definition EN *",
    tm_body_ru: "Description RU (paragraphs on new lines)", tm_body_en: "Description EN (paragraphs on new lines)",
    tm_items_hint: "Extra items: Label | Text RU | Text EN (one per line, optional)",
    tm_order: "Order", tm_need_v8: "Apply supabase_migration_v8.sql in Supabase to manage terms.",
    tm_import: "Import default terms into database", tm_import_done: "Default terms imported.", tm_delete_confirm: "Delete this term?",
    tm_image: "Term photo (optional — defaults to sequence)", tm_choose_img: "Choose photo",
    nw_all: "All news", nw_records: "Records", nw_strategies: "Strategies", nw_events: "Events", nw_files: "Files", nw_mods: "Mods",
    nw_add: "Add news", nw_edit: "Edit news", nw_empty: "No news yet.", nw_excerpt_ru: "Short summary RU",
    nw_excerpt_en: "Short summary EN", nw_body_ru: "Article text RU", nw_body_en: "Article text EN",
    nw_main_img: "Main image", nw_extra_imgs: "Extra images (multiple allowed)", nw_extra_urls: "Or extra image URLs (one per line)",
    nw_link_file: "Link a file from Knowledge Base (optional)", nw_no_file: "No linked file",
    nw_links_hint: "Links: Label | URL (one per line, optional)", nw_links_title: "Useful links",
    nw_go_file: "Go to file", nw_date: "Publish date", nw_category: "Category", nw_need_v10: "Apply supabase_migration_v10.sql in Supabase to manage news.",
    nw_delete_confirm: "Delete this news post?", nw_preview: "Preview",
    fl_all: "All files", fl_splits: "Splits", fl_autosplitters: "Autosplitters", fl_trainers: "Trainers", fl_mods: "Mods", fl_other: "Other",
    fl_community: "Speedrun Community", fl_search_ph: "Search files...", fl_add: "Add file", fl_empty: "No files added yet.",
    fl_upload_title: "New file", fl_title_ru: "Title (RU)", fl_title_en: "Title (EN, optional)",
    fl_desc_ru: "Description (RU)", fl_desc_en: "Description (EN, optional)", fl_category: "Category",
    fl_choose_file: "Choose file", fl_select_file: "Click to choose a file (up to 50 MB)",
    fl_uploading: "Uploading…", fl_cancel: "Cancel", fl_delete_confirm: "Delete this file?",
    fl_need_v4: "Apply supabase_migration_v4.sql in Supabase to upload files.", fl_too_big: "File is larger than 50 MB.",
    g_full_game: "Full Game", g_ils: "ILs", g_other: "Other", g_add: "Add guide", g_empty: "No guides added yet.",
    g_upload_title: "New guide", g_level: "Level", g_video_url: "Video link (YouTube, Twitch, Rutube)",
    g_image_url: "Custom cover (https://…, optional)", g_image_hint: "YouTube thumbnails are filled in automatically.",
    g_save: "Save", g_saving: "Saving…", g_watch: "Open on original site", g_need_v5: "Apply supabase_migration_v5.sql in Supabase to add guides.", g_bad_url: "Enter a valid https:// video link.",
    g_author: "Author (optional, e.g. Nikko)", g_by: "By",
    hf_add: "Add player", hf_year: "Year", hf_nick: "Player nickname", hf_realname: "Full name (optional)",
    hf_avatar: "Avatar (top circle)", hf_image: "Card photo *", hf_order: "Order in year",
    hf_soon_profile: "A dedicated Hall of Fame profile is coming soon.", hf_empty: "No players added yet.",
    hf_need_v7: "Apply supabase_migration_v7.sql in Supabase to manage the Hall of Fame.", hf_choose_img: "Choose image",
    hf_add_year: "Add year", hf_edit_year: "Edit year", hf_players_count: "Players in year", hf_player_n: "Player", hf_banner: "Card banner",
    hf_delete_year: "Delete year", hf_delete_year_confirm: "Delete this year and all of its players?", hf_no_admin_db: "Database does not see admin rights. Check role = 'admin' in profiles and apply supabase_migration_v7.sql.",

    lb_title: "Leaderboard", lb_sub: "Points by category: Any%, Any% Restricted, DLC and all ILs (including DLC).",
    lb_tab_ru: "Russian", lb_tab_world: "World",
    th_rank: "#", th_player: "Player", th_total: "Total",

    hall_title: "Hall of Fame", hall_sub: "Famous players and historical community events.",
    hall_players: "Players", hall_history: "History",
    hall_players_sub: "Those who left their mark on speedrunning history.", hall_history_sub: "Key moments in the community history.", hall_empty: "Nothing here yet",

    btn_info: "More info",
    modal_title: "Additional Information",
    modal_p1: "The site is developed by one person. If you found a bug, write to @GhhhostoBot in Telegram, or to me on Discord - baki_drovosek.",
    modal_p2: "If you want me to add your language to the site, write to the same contacts, I will add any.",
    modal_p3: "If you have ideas, feel free to suggest them. This site is created for the community, so each of you can suggest something.",
    modal_p4: "THE ENTIRE English translation is made by a translator.",
    modal_ok: "Got it",
    video_soon: "Video coming soon",
    download: "Download",
    data_not_loaded: "Data not loaded. Run update_lb.py"
  }
};

function currentLang() {
  try { return localStorage.getItem('siteLang') || 'ru'; } catch (e) { return 'ru'; }
}

function t(key) {
  const lang = currentLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.ru[key] || key;
}

function applyLanguage(lang) {
  localStorage.setItem('siteLang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) el.textContent = TRANSLATIONS[lang][key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) el.innerHTML = TRANSLATIONS[lang][key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) el.placeholder = TRANSLATIONS[lang][key];
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) el.title = TRANSLATIONS[lang][key];
  });
  document.querySelectorAll('.lang-option').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });
  document.querySelectorAll('[data-lb="ru"]').forEach(el => {
    el.style.display = lang === 'en' ? 'none' : '';
  });

  if (typeof window.refreshAllContent === 'function') window.refreshAllContent(lang);
}
