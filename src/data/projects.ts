export interface Localized {
  ru: string;
  zh: string;
}

export interface Project {
  /** URL-slug детальной страницы; если null — название без ссылки */
  slug: string | null;
  name: Localized;
  image: string; // путь относительно public/, подставлять через withBase()
  description: Localized; // 2–3 предложения на ru
  badges: Localized[]; // 1–3 бейджа
  /** Внешняя ссылка на живой проект; если null — ссылка не выводится */
  url: string | null;
}

export const projects: Project[] = [
  {
    slug: 'noga-dog',
    name: { ru: 'Нога дог', zh: '诺加狗（宠物抓挠腿）' },
    image: '/images/projects/noga-dog.jpg',
    description: {
      ru: 'Нога, о которой мечтает каждая собака (и кошка). Пока вы сидите с чашкой кофе, Йорк ищет, обо что бы потереться. Теперь есть отдельная нога для этого. Чесалка, массажёр и стачиватель когтей — в одном устройстве. Ваши штаны скажут спасибо.',
      zh: '每只狗（和猫）都梦想的一条腿。您喝咖啡时，约克总在找地方蹭痒。现在有了专门的腿：抓痒、按摩、磨爪三合一。您的裤子会感谢您。',
    },
    badges: [{ ru: 'Оборудование', zh: '设备' }],
    url: 'https://nogadog.kimi.page/',
  },
  {
    slug: 'АвтоИмпортАналитика',
    name: { ru: 'АвтоИмпорт Аналитика', zh: '汽车进口分析' },
    image: '/images/projects/avtoimport-analitika.jpg',
    description: {
      ru: 'АвтоИмпорт Аналитика — выгоден ли привоз авто из-за рубежа. Аналитика рентабельности ввоза автомобилей в РФ и сравнение цен на внутреннем рынке.',
      zh: '汽车进口分析——从海外进口汽车到俄罗斯是否划算。评估进口盈利能力，并与国内市场价格对比。',
    },
    badges: [{ ru: 'Поставка', zh: '供应' }],
    url: 'https://autoai.kimi.page/',
  },
  {
    slug: 'Аукцион-Аналитик',
    name: { ru: 'Аукцион-Аналитик', zh: '拍卖分析师' },
    image: '/images/projects/auai.jpg',
    description: {
      ru: 'Аукцион-Аналитик — выгоден ли выкуп авто с торгов. Аналитика лотов с аукционов: расчёт маржи по моделям, годам и городам, вердикт по каждому лоту с учётом доставки и всех затрат.',
      zh: '拍卖分析师——从拍卖会购买汽车是否划算。按车型、年份和城市计算利润，每辆车均给出含运输和全部费用的结论。',
    },
    badges: [{ ru: 'Поставка', zh: '供应' }],
    url: 'https://auai.kimi.page/',
  },
  {
    slug: 'ТишеДОГ',
    name: { ru: 'ТишеДОГ', zh: 'TisheDOG 智能狗窝' },
    image: '/images/projects/tishedog.jpg',
    description: {
      ru: 'ТишеДОГ — умный лежак для собак, которые храпят. Комфортный сон для питомца и тишина для хозяина.',
      zh: 'TisheDOG——为打鼾的狗狗设计的智能狗窝。宠物安睡，主人安静。',
    },
    badges: [{ ru: 'Оборудование', zh: '设备' }],
    url: 'https://tishedog.kimi.page/',
  },
  {
    slug: 'Умник-без-кофеина',
    name: { ru: 'Умник без кофеина', zh: 'UMNIKUM 无咖啡因健脑饮料' },
    image: '/images/projects/umnik.jpg',
    description: {
      ru: 'Умник без кофеина (УМНИКУМ) — ноотропный напиток для концентрации и ясности ума. Ровная энергия без кофеина, нервозности и откатов.',
      zh: 'UMNIKUM——不含咖啡因的益智饮料，帮助集中注意力、保持头脑清醒。能量平稳，无紧张与反弹。',
    },
    badges: [{ ru: 'Поставка', zh: '供应' }],
    url: 'https://umnik.kimi.page/',
  },
  {
    slug: 'ZIPTOP-Эко-система',
    name: { ru: 'ZIPTOP Эко-система', zh: 'ZIPTOP 生态系统' },
    image: '/images/projects/ziptop-eco.jpg',
    description: {
      ru: 'ZIPTOP Эко-система — каталог запчастей для бытовой техники в Новосибирске. Единая экосистема проектов и сервисов ЗИПТОП.',
      zh: 'ZIPTOP 生态系统——新西伯利亚家用电器配件目录。ZIPTOP 项目与服务的一体化生态。',
    },
    badges: [{ ru: 'Партнёрство', zh: '合作' }],
    url: 'https://ziptop.kimi.page/',
  },
  {
    slug: 'Бильярд-Премиум',
    name: { ru: 'Бильярд Премиум', zh: '高级台球俱乐部' },
    image: '/images/projects/billiard.jpg',
    description: {
      ru: 'Бильярд Премиум — инвестиционная презентация бильярдного клуба. Концепция, экономика и потенциал премиального клуба.',
      zh: '高级台球俱乐部投资演示：高端俱乐部的概念、经济模型与增长潜力。',
    },
    badges: [{ ru: 'Инвестиции', zh: '投资' }],
    url: 'https://billiard.kimi.page/',
  },
  {
    slug: 'Расслаблетик',
    name: { ru: 'Расслаблетик', zh: 'STILLA 放松饮料' },
    image: '/images/projects/rasslabletik.jpg',
    description: {
      ru: 'Расслаблетик (ШТИЛЬ · STILLA) — будь спокоен и продуктивен. Спокойствие и фокус без потери эффективности.',
      zh: 'STILLA——保持平静与高效。放松身心，同时不损失效率。',
    },
    badges: [{ ru: 'Поставка', zh: '供应' }],
    url: 'https://shtill.kimi.page/',
  },
  {
    slug: 'AI-OS-VITAMIN',
    name: { ru: 'AI-OS-VITAMIN', zh: 'AI-OS-VITAMIN' },
    image: '/images/projects/vitamin.jpg',
    description: {
      ru: 'AI-OS-VITAMIN — ритм, в котором работает твой день. Операционная система дня: энергия, фокус и распорядок.',
      zh: 'AI-OS-VITAMIN——你一天高效工作的节奏。一天的“操作系统”：能量、专注与作息。',
    },
    badges: [{ ru: 'Поставка', zh: '供应' }],
    url: 'https://kodex.kimi.page/',
  },
  {
    slug: 'AI-OS-VITAMIN2',
    name: { ru: 'AI-OS-VITAMIN2', zh: 'AI-OS-VITAMIN2' },
    image: '/images/projects/vitamin2.jpg',
    description: {
      ru: 'AI-OS-VITAMIN2 — система дня в 4 банках. Обновлённая версия витаминной AI-OS: полный цикл поддержки дня.',
      zh: 'AI-OS-VITAMIN2——四罐装的一天系统。维生素版 AI-OS 的升级：全天完整支持。',
    },
    badges: [{ ru: 'Поставка', zh: '供应' }],
    url: 'https://ritmus.kimi.page/',
  },
  {
    slug: 'Зеркальная-жизнь-и-AI',
    name: { ru: 'Зеркальная жизнь и AI', zh: '镜像生命与 AI' },
    image: '/images/projects/marsai.jpg',
    description: {
      ru: 'Зеркальная жизнь и AI — вторая хиральность: Марс как естественный биоконтинент. Исследовательский проект о зеркальной биологии и AI.',
      zh: '镜像生命与 AI——第二手性：火星作为天然生物大陆。关于镜像生物学与人工智能的研究项目。',
    },
    badges: [{ ru: 'Исследование', zh: '研究' }],
    url: 'https://marsai.kimi.page/',
  },
  {
    slug: 'Банк-Максима',
    name: { ru: 'Банк Максима', zh: 'Maxima 银行' },
    image: '/images/projects/bankmaxima.jpg',
    description: {
      ru: 'Банк Максима — финансовая надёжность для бизнеса. РКО, ВЭД и банковские гарантии для компаний.',
      zh: 'Maxima 银行——为企业提供金融可靠性。结算、跨境业务与银行担保。',
    },
    badges: [{ ru: 'Финтех', zh: '金融科技' }],
    url: 'https://bankmaxima.kimi.page/',
  },
  {
    slug: 'NOEMA-AGI-UDI',
    name: { ru: 'NOEMA Игра об AGI+UDI', zh: 'NOEMA：AGI+UDI 游戏' },
    image: '/images/projects/noema.jpg',
    description: {
      ru: 'NOEMA — игра об AGI и UDI. «Протокол изобилия»: интерактивное исследование искусственного интеллекта и универсального базового дохода.',
      zh: 'NOEMA——关于 AGI 与 UBI 的游戏。《丰盈协议》：关于人工智能与全民基本收入的互动探索。',
    },
    badges: [{ ru: 'Игра', zh: '游戏' }],
    url: 'https://noemas.kimi.page/',
  },
  {
    slug: '3D-FLUX-MATRIX',
    name: { ru: '3D FLUX MATRIX', zh: '3D FLUX MATRIX' },
    image: '/images/projects/flux3d.jpg',
    description: {
      ru: '3D FLUX MATRIX — от материалов к устройствам. Интерактивная 3D-визуализация технологической цепочки FLUX.',
      zh: '3D FLUX MATRIX——从材料到设备。FLUX 技术链的交互式 3D 可视化。',
    },
    badges: [{ ru: 'Исследование', zh: '研究' }],
    url: 'https://3dflux.kimi.page/',
  },
  {
    slug: 'Планировщик-задач',
    name: { ru: 'Планировщик задач', zh: '任务规划器' },
    image: '/images/projects/planner.jpg',
    description: {
      ru: 'Планировщик задач ЗИПТОП — рабочий инструмент для постановки и контроля задач. Доступ к интерфейсу предоставляется после входа администратора ZIP Market.',
      zh: 'ZIPTOP 任务规划器——用于安排和跟踪任务的工作工具。ZIP Market 管理员登录后可使用管理界面。',
    },
    badges: [{ ru: 'Сервис', zh: '服务' }],
    url: 'https://зиптоп.рф/каталог/admin/planner/',
  },
  {
    slug: '3D-Бильярд',
    name: { ru: '3D Бильярд', zh: '3D 台球' },
    image: '/images/projects/billiard3d.jpg',
    description: {
      ru: '3D Бильярд — CLUB No.9: бильярд от первого лица с физикой ударов. Атмосферная интерактивная 3D-игра, которая запускается прямо в браузере.',
      zh: '3D 台球——CLUB No.9：第一人称物理台球游戏。沉浸式的交互式 3D 体验，可直接在浏览器中游玩。',
    },
    badges: [{ ru: 'Игра', zh: '游戏' }],
    url: 'https://3dbilliard.kimi.page/',
  },
];
