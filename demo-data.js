/* Демонстрационный локальный каталог. Метаданные и обложки: Shikimori. */
const DEMO_DATA = [
  {
    id: 'demo_frieren', malId: 52991,
    title: 'Провожающая в последний путь Фрирен',
    year: 2023, type: 'TV', episodes: 28, malScore: 9.24,
    poster: 'assets/covers/52991.jpg',
    genres: ['Драма', 'Приключения', 'Фэнтэзи'], themes: [],
    description: 'После победы над Королём демонов эльфийка Фрирен переживает своих друзей-людей и отправляется в новое путешествие. Спокойная история о памяти, времени и том, как заново научиться понимать близких.',
    note: 'Смотреть без спешки, лучше по 2–3 серии за вечер.', priority: 4,
    foundBy: 'both', addedBy: 'kirill',
    sourceUrl: 'https://www.crunchyroll.com/search?q=Frieren%20Beyond%20Journey%27s%20End',
    u: {
      kirill: { status: 'completed', rating: 9.2, ep: 28, comment: 'Очень тихое и точное. После финала ещё долго думаешь о мелких сценах.' },
      ilya: { status: 'watching', rating: null, ep: 18, comment: 'Нравится, что приключение не торопится.' }
    }
  },
  {
    id: 'demo_steins_gate', malId: 9253,
    title: 'Врата Штейна', year: 2011, type: 'TV', episodes: 24, malScore: 9.07,
    poster: 'assets/covers/9253.jpg',
    genres: ['Драма', 'Фантастика', 'Триллер'], themes: ['Путешествие во времени'],
    description: 'Самопровозглашённый сумасшедший учёный Окабэ Ринтаро и его друзья случайно создают устройство, способное отправлять сообщения в прошлое. Сначала это кажется игрой, но каждое изменение истории ведёт к всё более серьёзным последствиям.',
    note: 'Первые серии неспешные, дальше становится заметно напряженнее.', priority: 0,
    foundBy: 'kirill', addedBy: 'kirill',
    sourceUrl: 'https://www.crunchyroll.com/search?q=Steins%3BGate',
    u: {
      kirill: { status: 'completed', rating: 9.0, ep: 24, comment: 'Отличный пример истории, где ранняя бытовая часть нужна финалу.' },
      ilya: { status: 'completed', rating: 8.5, ep: 24, comment: 'Начало раскачивается, но вторая половина того стоит.' }
    }
  },
  {
    id: 'demo_vinland', malId: 37521,
    title: 'Сага о Винланде', year: 2019, type: 'TV', episodes: 24, malScore: 8.78,
    poster: 'assets/covers/37521.jpg',
    genres: ['Драма', 'Приключения', 'Экшен'], themes: ['Исторический', 'Военное'],
    description: 'Юный Торфинн вырастает среди викингов и мечтает о далёкой земле Винланд. После гибели отца он оказывается втянут в войну и месть, которые постепенно заставляют его переосмыслить саму идею силы.',
    note: 'В общей очереди на следующий большой просмотр.', priority: 5,
    foundBy: 'ilya', addedBy: 'ilya',
    sourceUrl: 'https://www.crunchyroll.com/search?q=Vinland%20Saga',
    u: {
      kirill: { status: 'planned', rating: 8.5, ep: null, comment: 'Жду совместного просмотра.' },
      ilya: { status: 'try_ep1', rating: null, ep: 0, comment: 'Хочу проверить первую серию перед марафоном.' }
    }
  },
  {
    id: 'demo_fmab', malId: 5114,
    title: 'Стальной алхимик: Братство', year: 2009, type: 'TV', episodes: 64, malScore: 9.11,
    poster: 'assets/covers/5114.jpg',
    genres: ['Драма', 'Приключения', 'Фэнтэзи', 'Экшен'], themes: ['Военное'],
    description: 'Братья Эдвард и Альфонс Элрики нарушают главный закон алхимии, пытаясь вернуть мать, и жестоко расплачиваются за это. Чтобы восстановить свои тела, они отправляются на поиски философского камня и сталкиваются с заговором государственного масштаба.',
    note: 'Большой сериал — удобно смотреть блоками по аркам.', priority: 0,
    foundBy: 'both', addedBy: 'ilya',
    sourceUrl: 'https://www.crunchyroll.com/search?q=Fullmetal%20Alchemist%20Brotherhood',
    u: {
      kirill: { status: 'completed', rating: 9.5, ep: 64, comment: 'Редкий случай, где почти все линии получают достойное завершение.' },
      ilya: { status: 'completed', rating: 9.0, ep: 64, comment: 'Очень цельное приключение и сильные второстепенные герои.' }
    }
  },
  {
    id: 'demo_monster', malId: 19,
    title: 'Монстр', year: 2004, type: 'TV', episodes: 74, malScore: 8.9,
    poster: 'assets/covers/19.jpg',
    genres: ['Драма', 'Тайна', 'Триллер'], themes: ['Психологическое'],
    description: 'Нейрохирург Кэндзо Тэмма спасает жизнь мальчика, а годы спустя узнаёт, что его пациент связан с серией убийств. Расследование превращается в медленное психологическое противостояние и путешествие по Европе.',
    note: 'Лучше не ставить между короткими комедиями — нужен отдельный настрой.', priority: 2,
    foundBy: 'kirill', addedBy: 'kirill',
    sourceUrl: null,
    u: {
      kirill: { status: 'completed', rating: 9.0, ep: 74, comment: 'Медленный, но очень внимательный триллер без лишней мистификации.' },
      ilya: { status: 'planned', rating: null, ep: null, comment: '' }
    }
  },
  {
    id: 'demo_violet', malId: 33352,
    title: 'Вайолет Эвергарден', year: 2018, type: 'TV', episodes: 13, malScore: 8.7,
    poster: 'assets/covers/33352.jpg',
    genres: ['Драма'], themes: ['Военное'],
    description: 'Бывшая девочка-солдат Вайолет начинает работать курьером-писарем и помогает людям выражать чувства в письмах. Через истории клиентов она учится понимать эмоции и значение последних слов своего командира.',
    note: '', priority: 2, foundBy: 'ilya', addedBy: 'ilya',
    sourceUrl: null,
    u: {
      kirill: { status: 'none', rating: null, ep: null, comment: '' },
      ilya: { status: 'completed', rating: 8.5, ep: 13, comment: 'Красивая и очень эмоциональная, особенно отдельные истории клиентов.' }
    }
  },
  {
    id: 'demo_mob', malId: 32182,
    title: 'Моб Психо 100', year: 2016, type: 'TV', episodes: 12, malScore: 8.49,
    poster: 'assets/covers/32182.jpg',
    genres: ['Комедия', 'Экшен', 'Сверхъестественное'], themes: ['Школа', 'Супер сила'],
    description: 'Школьник Шигэо Кагэяма обладает огромной экстрасенсорной силой, но больше всего хочет стать увереннее и наладить обычную жизнь. Его наставник-самозванец охотно использует способности мальчика, пока подавленные эмоции не становятся по-настоящему опасными.',
    note: 'Подходит как более лёгкий вариант между длинными драмами.', priority: 3,
    foundBy: 'both', addedBy: 'kirill',
    sourceUrl: 'https://www.crunchyroll.com/search?q=Mob%20Psycho%20100',
    u: {
      kirill: { status: 'watching', rating: null, ep: 7, comment: 'Визуально постоянно придумывает что-то новое.' },
      ilya: { status: 'watching', rating: null, ep: 7, comment: 'Зашло после пары первых серий.' }
    }
  },
  {
    id: 'demo_spirited', malId: 199,
    title: 'Унесённые призраками', year: 2001, type: 'Movie', episodes: 1, malScore: 8.77,
    poster: 'assets/covers/199.jpg',
    genres: ['Драма', 'Приключения', 'Сверхъестественное'], themes: ['Мифология'],
    description: 'Десятилетняя Тихиро и её родители случайно попадают в мир духов. Чтобы спасти превратившихся в свиней родителей и вернуться домой, девочке приходится устроиться на работу в бани, которыми правит колдунья Юбаба.',
    note: 'Хороший вариант на один вечер.', priority: 0,
    foundBy: 'both', addedBy: 'ilya',
    sourceUrl: null,
    u: {
      kirill: { status: 'completed', rating: 9.0, ep: 1, comment: 'Мир, к которому хочется возвращаться.' },
      ilya: { status: 'completed', rating: 8.0, ep: 1, comment: 'Очень сильная атмосфера и музыка.' }
    }
  }
];
