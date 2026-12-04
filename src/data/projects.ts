export interface LocalizedText {
  ru: string;
  zh: string;
}

export interface Project {
  /** URL-slug детальной страницы; если null — название без ссылки */
  slug: string | null;
  name: LocalizedText;
  image: string; // путь относительно public/, подставлять через withBase()
  description: LocalizedText; // 2–3 предложения
  badges: LocalizedText[]; // 1–3 бейджа
  /** Внешняя ссылка на живой проект; если null — ссылка не выводится */
  url: string | null;
}

export const projects: Project[] = [
  {
    slug: 'noga-dog',
    name: { ru: 'Нога дог', zh: 'Нога дог 宠物智能腿柱' },
    image: '/images/projects/noga-dog.jpg',
    description: {
      ru:
        'Нога, о которой мечтает каждая собака (и кошка). ' +
        'Пока вы сидите с чашкой кофе, Йорк ищет, обо что бы потереться. ' +
        'Теперь есть отдельная нога для этого. Чесалка, массажёр и стачиватель ' +
        'когтей — в одном устройстве. Ваши штаны скажут спасибо.',
      zh:
        '每只狗狗（和猫咪）梦寐以求的专用“腿柱”。当您坐着喝咖啡时，宠物总想找东西蹭一蹭。现在有了专为它设计的独立磨爪按摩柱，集抓痒、按摩与磨爪于一体，保护您的裤脚。',
    },
    badges: [{ ru: 'Оборудование', zh: '设备' }],
    url: 'https://nogadog.kimi.page/',
  },
  {
    slug: 'АвтоИмпортАналитика',
    name: { ru: 'АвтоИмпорт Аналитика', zh: 'АвтоИмпорт 汽车进口分析' },
    image: '/images/projects/avtoimport-analitika.jpg',
    description: {
      ru:
        'АвтоИмпорт Аналитика — выгоден ли привоз авто из-за рубежа. ' +
        'Аналитика рентабельности ввоза автомобилей в РФ и сравнение цен ' +
        'на внутреннем рынке.',
      zh:
        'АвтоИмпорт 汽车进口分析——评估从海外进口汽车是否划算，提供进口俄罗斯的利润率分析及本地市场价格对比。',
    },
    badges: [{ ru: 'Поставка', zh: '供货' }],
    url: 'https://autoai.kimi.page/',
  },
  {
    slug: 'Аукцион-Аналитик',
    name: { ru: 'Аукцион-Аналитик', zh: '拍卖分析助手' },
    image: '/images/projects/auai.jpg',
    description: {
      ru:
        'Аукцион-Аналитик — выгоден ли выкуп авто с торгов. Аналитика лотов ' +
        'с аукционов: расчёт маржи по моделям, годам и городам, вердикт ' +
        'по каждому лоту с учётом доставки и всех затрат.',
      zh:
        '拍卖分析助手——评估拍卖车辆是否值得竞拍。按车型、年份和城市测算利润空间，结合运费与各项税费给出每个拍品的综合结论。',
    },
    badges: [{ ru: 'Поставка', zh: '供货' }],
    url: 'https://auai.kimi.page/',
  },
  {
    slug: 'ТишеДОГ',
    name: { ru: 'ТишеДОГ', zh: 'ТишеДОГ 智能止鼾狗窝' },
    image: '/images/projects/tishedog.jpg',
    description: {
      ru:
        'ТишеДОГ — умный лежак для собак, которые храпят. Комфортный сон ' +
        'для питомца и тишина для хозяина.',
      zh:
        'ТишеДОГ——专为打鼾犬设计的智能宠物窝，为爱宠提供舒适睡眠，为主人带来安静夜晚。',
    },
    badges: [{ ru: 'Оборудование', zh: '设备' }],
    url: 'https://tishedog.kimi.page/',
  },
  {
    slug: 'Умник-без-кофеина',
    name: { ru: 'Умник без кофеина', zh: 'Умник 无咖啡因益智饮品' },
    image: '/images/projects/umnik.jpg',
    description: {
      ru:
        'Умник без кофеина (УМНИКУМ) — ноотропный напиток для концентрации ' +
        'и ясности ума. Ровная энергия без кофеина, нервозности и откатов.',
      zh:
        'Умник 无咖啡因益智饮品（УМНИКУМ）——提升专注力与思维清晰度的益智饮品，不含咖啡因，提供平稳持久的能量，无焦虑或疲惫反扑。',
    },
    badges: [{ ru: 'Поставка', zh: '供货' }],
    url: 'https://umnik.kimi.page/',
  },
  {
    slug: 'ZIPTOP-Эко-система',
    name: { ru: 'ZIPTOP Эко-система', zh: 'ZIPTOP 生态体系' },
    image: '/images/projects/ziptop-eco.jpg',
    description: {
      ru:
        'ZIPTOP Эко-система — каталог запчастей для бытовой техники ' +
        'в Новосибирске. Единая экосистема проектов и сервисов ЗИПТОП.',
      zh:
        'ZIPTOP 生态体系——新西伯利亚家电零部件目录与一站式项目服务生态平台。',
    },
    badges: [{ ru: 'Партнёрство', zh: '合作' }],
    url: 'https://ziptop.kimi.page/',
  },
  {
    slug: 'Бильярд-Премиум',
    name: { ru: 'Бильярд Премиум', zh: '高端台球俱乐部' },
    image: '/images/projects/billiard.jpg',
    description: {
      ru:
        'Бильярд Премиум — инвестиционная презентация бильярдного клуба. ' +
        'Концепция, экономика и потенциал премиального клуба.',
      zh:
        '高端台球俱乐部——台球俱乐部投资推介方案，涵盖空间理念、财务模型与高端消费市场潜力。',
    },
    badges: [{ ru: 'Инвестиции', zh: '投资' }],
    url: 'https://billiard.kimi.page/',
  },
  {
    slug: 'Расслаблетик',
    name: { ru: 'Расслаблетик', zh: 'Расслаблетик 舒缓饮品' },
    image: '/images/projects/rasslabletik.jpg',
    description: {
      ru:
        'Расслаблетик (ШТИЛЬ · STILLA) — будь спокоен и продуктивен. ' +
        'Спокойствие и фокус без потери эффективности.',
      zh:
        'Расслаблетик（ШТИЛЬ · STILLA）——保持从容与高效，在放松状态下维持专注力而不降低工作效率。',
    },
    badges: [{ ru: 'Поставка', zh: '供货' }],
    url: 'https://shtill.kimi.page/',
  },
  {
    slug: 'AI-OS-VITAMIN',
    name: { ru: 'AI-OS-VITAMIN', zh: 'AI-OS-VITAMIN 每日节奏系统' },
    image: '/images/projects/vitamin.jpg',
    description: {
      ru:
        'AI-OS-VITAMIN — ритм, в котором работает твой день. Операционная ' +
        'система дня: энергия, фокус и распорядок.',
      zh:
        'AI-OS-VITAMIN——驱动高效每一天的个人节奏操作系统，兼顾精力管理、专注力与日常作息。',
    },
    badges: [{ ru: 'Поставка', zh: '供货' }],
    url: 'https://kodex.kimi.page/',
  },
  {
    slug: 'AI-OS-VITAMIN2',
    name: { ru: 'AI-OS-VITAMIN2', zh: 'AI-OS-VITAMIN2 四罐装日节律系统' },
    image: '/images/projects/vitamin2.jpg',
    description: {
      ru:
        'AI-OS-VITAMIN2 — система дня в 4 банках. Обновлённая версия ' +
        'витаминной AI-OS: полный цикл поддержки дня.',
      zh:
        'AI-OS-VITAMIN2——四罐装全天候节律系统，升级版维生素 AI-OS，提供全周期日常能量支持。',
    },
    badges: [{ ru: 'Поставка', zh: '供货' }],
    url: 'https://ritmus.kimi.page/',
  },
  {
    slug: 'Зеркальная-жизнь-и-AI',
    name: { ru: 'Зеркальная жизнь и AI', zh: '镜像生命与 AI' },
    image: '/images/projects/marsai.jpg',
    description: {
      ru:
        'Зеркальная жизнь и AI — вторая хиральность: Марс как естественный ' +
        'биоконтинент. Исследовательский проект о зеркальной биологии и AI.',
      zh:
        '镜像生命与 AI——第二手性：将火星视作天然生物大陆，聚焦镜像生物学与人工智能的科研探索项目。',
    },
    badges: [{ ru: 'Исследование', zh: '研究' }],
    url: 'https://marsai.kimi.page/',
  },
];
