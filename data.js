window.DATA = {
  terms: [
    { slug: 'pb', term: 'PB', alt: 'Personal Best',
      definition: { ru: 'Личный рекорд', en: 'Personal Best' },
      body: {
        ru: ['Твой самый лучший результат в конкретной категории. Например, если ты прошел игру за 1 час 10 минут, а потом перебил свой результат до 1 часа 5 минут — твой новый PB теперь 1:05:00.'],
        en: ['Your best time in a specific category. For example, if you beat the game in 1 hour 10 minutes, and then improved it to 1 hour 5 minutes — your new PB is now 1:05:00.']
      }
    },
    { slug: 'wr', term: 'WR', alt: 'World Record',
      definition: { ru: 'Мировой рекорд', en: 'World Record' },
      body: {
        ru: ['Самый быстрый забег в мире на данный момент в определенной категории.'],
        en: ['The fastest run in the world at the moment in a specific category.']
      }
    },
    { slug: 'wr-tie', term: 'WR Tie',
      definition: { ru: 'Ничья с мировым рекордом', en: 'Tie with World Record' },
      body: {
        ru: ['Ситуация, когда твой забег в точности совпал по времени с текущим мировым рекордом (вплоть до миллисекунд). В таком случае оба игрока получают первое место в таблице.'],
        en: ['A situation where your run exactly matches the current world record time (down to milliseconds). In this case, both players get first place on the leaderboard.']
      }
    },
    { slug: 'fwr', term: 'FWR', alt: 'Former World Record',
      definition: { ru: 'Бывший мировой рекорд', en: 'Former World Record' },
      body: {
        ru: ['Рекорд, который когда-то был лучшим в мире, но его побили. Если сегодня кто-то поставил новый WR, то старый рекорд автоматически становится FWR.'],
        en: ['A record that was once the best in the world but got beaten. If someone sets a new WR today, the old record automatically becomes an FWR.']
      }
    },
    { slug: 'pace', term: 'Pace', alt: 'Пэйс',
      definition: { ru: 'Темп', en: 'Pace' },
      body: {
        ru: ['Это твоя скорость по сравнению с чем-либо (обычно с WR или твоим PB). Например: «У меня был WR pace» — это означает, что ты шел вровень или быстрее мирового рекорда.'],
        en: ['Your speed compared to something (usually WR or your PB). For example: "I was on WR pace" — means you were going equal to or faster than the world record.']
      }
    },
    { slug: 'sub', term: 'Sub', alt: 'Sub-X',
      definition: { ru: 'Быстрее, чем X', en: 'Faster than X' },
      body: {
        ru: ['Приставка, которая означает «меньше определенного времени». Например, Sub-1 hour означает «быстрее, чем за 1 час». Sub-40 — быстрее 40 минут.'],
        en: ['A prefix meaning "less than a certain time". For example, Sub-1 hour means "faster than 1 hour". Sub-40 — faster than 40 minutes.']
      }
    },
    { slug: 'sob', term: 'SoB', alt: 'Sum of Best',
      definition: { ru: 'Сумма лучших отрезков', en: 'Sum of Best' },
      body: {
        ru: ['Теоретический идеальный забег. SoB — это если ты возьмешь свое лучшее время с каждого сегмента и сложишь их вместе.'],
        en: ['A theoretical perfect run. SoB is if you take your best time from each segment and add them together.']
      }
    },
    { slug: 'split', term: 'Split',
      definition: { ru: 'Отрезок, сегмент', en: 'Split, segment' },
      body: {
        ru: ['Часть забега, на которую разбита игра для удобства отслеживания времени.'],
        en: ['A part of the run that the game is divided into for easy time tracking.']
      }
    },
    { slug: 'best-segment', term: 'Best Segment', alt: 'Gold',
      definition: { ru: 'Лучший сегмент', en: 'Best Segment' },
      body: {
        ru: ['Твой личный рекорд на конкретном отрезке. Допустим, ты проходил сегмент Trap за 2:42, а теперь смог за 2:39 — это твой новый Best Segment.'],
        en: ['Your personal record on a specific segment. Let\'s say you did the Trap segment in 2:42, and now you did it in 2:39 — that\'s your new Best Segment.']
      }
    },
    { slug: 'community-gold', term: 'Community Gold',
      definition: { ru: 'Лучший сегмент в комьюнити', en: 'Community Gold' },
      body: {
        ru: ['Лучшее время на сегменте среди всех игроков мира за все время.'],
        en: ['The best time on a segment among all players in the world of all time.']
      }
    },
    { slug: 'reset', term: 'Reset', alt: 'Ресет',
      definition: { ru: 'Перезапуск', en: 'Reset' },
      body: {
        ru: ['Если ты запорол скип в начале игры и потерял много времени, ты начинаешь новый забег.'],
        en: ['If you ruined a skip at the start of the game and lost a lot of time, you start a new run.']
      }
    },
    { slug: 'run', term: 'Run',
      definition: { ru: 'Забег', en: 'Run' },
      body: {
        ru: ['Одно прохождение игры на время от старта до финиша.'],
        en: ['One playthrough of the game for time from start to finish.']
      }
    },
    { slug: 'race', term: 'Race',
      definition: { ru: 'Гонка', en: 'Race' },
      body: {
        ru: ['Два и более игроков начинают забег в один и тот же момент. Кто приходит первым — побеждает.'],
        en: ['Two or more players start a run at the exact same moment. The one who finishes first wins.']
      }
    },
    { slug: 'timing-method', term: 'Timing method',
      definition: { ru: 'Метод подсчета времени', en: 'Timing method' },
      body: {
        ru: ['Способ, по которому считают время забега. Основные для Little Nightmares:'],
        en: ['The method by which the run time is calculated. Main ones for Little Nightmares:']
      },
      items: [
        { label: 'LRT (Load Removed Time)', text: { ru: 'Время, из которого вычтены паузы и загрузки. Это основной метод для LN.', en: 'Time with pauses and loads removed. This is the main method for LN.' } },
        { label: 'RTA (Real Time Attack)', text: { ru: 'Общее время, которое ты затратил на весь забег, включая загрузки.', en: 'The total time it took you to complete the run, including loads.' } },
      ] 
    },
    { slug: 'derust', term: 'Derust', alt: 'Де-раст',
      definition: { ru: 'Восстановительный забег', en: 'Warm-up run' },
      body: {
        ru: ['Забег, в котором ты не делаешь ресеты и игнорируешь потерю времени, а просто доигрываешь до конца. Используется для возвращения мышечной памяти.'],
        en: ['A run where you don\'t reset and ignore time loss, just finishing it. Used to regain muscle memory after a break.']
      }
    },
  ],

  guides: [
    { slug: 'livesplit-setup', 
      title: { ru: 'Установка и настройка LiveSplit', en: 'LiveSplit Setup and Configuration' },
      description: { ru: 'Пошаговая инструкция: скачать, настроить таймер, подключить сплиты для LN1.', en: 'splits tutor for LN1.' }, 
      video: '' },
    { slug: 'route-any', 
      title: { ru: 'Маршрут Any% (видео-разбор)', en: 'The Prison Guide' },
      description: { ru: 'Полный проход Any% с комментариями по каждому сегменту.', en: 'total guide.' }, 
      video: '' },
  ],

  files: [
    { 
      slug: 'any-splits', type: 'splits', 
      title: { ru: 'Сплиты Any%', en: 'Any% Splits' }, 
      description: { ru: 'Готовый файл сплитов LiveSplit для категории Any%.', en: 'LiveSplit splits file for Any%.' }, 
      format: 'LSS', size: '4 КБ', url: '#' 
    },
    { 
      slug: 'restricted-splits', type: 'splits', 
      title: { ru: 'Сплиты Restricted', en: 'Restricted Splits' }, 
      description: { ru: 'Файл сплитов для Restricted.', en: 'Splits file for Restricted.' }, 
      format: 'LSS', size: '4 КБ', url: '#' 
    },
    { 
      slug: 'autosplitter', type: 'autosplitter', 
      title: { ru: 'Автосплиттер LN1', en: 'LN1 Autosplitter' }, 
      description: { ru: 'Автосплиттер для LiveSplit.', en: 'Autosplitter for LiveSplit.' }, 
      format: 'ASL', size: '8 КБ', url: '#' 
    },
    { 
      slug: 'yellow-layout', type: 'layout', 
      title: { ru: 'Желтый Лэйаут', en: 'Yellow Layout' }, 
      description: { ru: 'Оформление в стиле дождевика Шестой.', en: 'Design inspired by Six\'s raincoat.' }, 
      format: 'LSL', size: '2 КБ', url: '#' 
    }
  ],

  leaderboard: {
    ru: [
      { name: 'IvanSpeed',  any: 1000, restricted: 700, il: 1000, total: 2700 },
      { name: 'NightRunner', any: 950, restricted: 665, il: 920,  total: 2535 },
      { name: 'ShadowKid',  any: 900, restricted: 630, il: 760,  total: 2290 },
    ],
    world: [],
  },

  hall: {
    players: [
      { name: 'NiceGouda', years: '2023–now',
        avatar: 'avatars/gouda.jpg',
        bio: { ru: 'Короткое описание для карточки', en: '...' },
        story: { ru: 'Длинный текст.\nНовая строка = новый абзац.', en: '...' },
        achievements: [ 'WR Any% 2021', { ru: '...', en: '...' } ],
        images: [ 'img/a.jpg', { src: 'img/b.jpg', caption: { ru: 'Подпись', en: '...' } } ],
        records: [ { cat: 'Any%', time: '32:50', place: 4, link: 'https://youtube.com/...' } ],
        links: { Twitch: 'https://...' } },

      { name: 'Nikko', years: '2018–2020',
        avatar: 'https://www.speedrun.com/static/user/y8dwrgj6/image.gif?v=1c86f83',
        bio: { ru: 'Короткое описание для карточки', en: 'Best Any% Player 2018-2020' },
        story: { ru: 'Длинный текст.\nНовая строка = новый абзац.', en: `Nikko is one of the most prominent and respected speedrunners in the Little Nightmares community
His contribution is not limited to his personal records
He also serves as a moderator and developer of auxiliary tools that other runners use

Personal Results and Leaderboard Presence
Nikko specializes in the PC version of the game and consistently delivers strong results across different categories
Among his verified runs are
LN2 DEMO Any percent 8 minutes 47 seconds 790 milliseconds and 4th place at the time of verification
The Prison Any percent 7 minutes 46 seconds 190 milliseconds with Load Removed Time and a result that remained near the top of the leaderboard for several years
Full Game Any percent All DLC 43 minutes 29 seconds 53 milliseconds with Real Time Attack at 44 minutes 15 seconds 22 milliseconds
These figures are not absolute world records but they demonstrate a level that allowed Nikko to remain among the strongest runners of the discipline for years

Community Contribution and Moderation and Autosplitters
Beyond the runs themselves Nikko actively developed the infrastructure for Little Nightmares speedrunners
He is part of the moderation team for the Little Nightmares leaderboards on the Speedrun website and he has been involved in verifying runs by other players
Nikko created a scripted autosplitter for DLC categories that automatically starts the timer removes loading times and makes chapter splits
This tool is still listed in the resources on the Speedrun website and the community uses it
Later other developers based their own autosplitters for Secrets of Maw on his work

Influence and Recognition
The authority of Nikko in the community is confirmed by the fact that other speedrunners directly reference his materials
A Chinese runner who set a record in Little Nightmares II noted that he learned from Nikko streams and videos and Nikko was a moderator of the discipline at that time
His runs also served as a kind of benchmark
In the description of one run by another player there is a direct challenge inviting someone to beat that result by Nikko
Nikko is therefore not just a timer with high numbers but a technical enthusiast and keeper of the rules who has helped make Little Nightmares speedrunning more accessible and organized for the entire community
` },
        achievements: [ 'WR Any% 2018, 2020 x3 ', { ru: '...', en: '...' } ],
        images: [ 'img/NikkoFirstWR3838.png', { src: 'img/NikkoDLC.png', caption: { ru: 'Подпись', en: '...' } } ],
        records: [ { cat: 'Any%', time: '32:50', place: 4, link: 'https://youtube.com/...' } ],
        links: { Twitch: 'https://...' } },

      { slug: 'saimoen', name: 'SaiMoen', 
        bio: { ru: '', en: 'First sub 33' },
        links: { Twitch: 'https://twitch.tv', YouTube: 'https://youtube.com' } },
      { slug: 'nikko', name: 'Nikko', 
        bio: { ru: '', en: '' },
        links: { Twitch: 'https://twitch.tv', YouTube: 'https://youtube.com' } },
      { slug: 'cakebombrodney', name: 'CakeBombRodney', 
        bio: { ru: '', en: '' },
        links: { Twitch: 'https://twitch.tv', YouTube: 'https://youtube.com' } },
    ],
    events: [
      { slug: 'history', date: '2017', 
        title: { ru: 'Первый Sub-40 в Any%', en: 'LN1 was released' },
        text: { ru: '', en: 'Tarsier Studios....' } },
      { slug: 'history', date: '2023', 
        title: { ru: 'Первый Sub-35 в Any%', en: 'sub35' },
        text: { ru: '', en: 'sub 35....' } },
    ],
  },
};