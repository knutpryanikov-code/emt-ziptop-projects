export interface Project {
  /** URL-slug детальной страницы; если null — название без ссылки */
  slug: string | null;
  name: string;
  image: string; // путь относительно public/, подставлять через withBase()
  description: string; // 2–3 предложения
  badges: string[]; // 1–3 бейджа: Оборудование / Поставка / Партнёрство / Сертификация
  /** Внешняя ссылка на живой проект; если null — ссылка не выводится */
  url: string | null;
}

export const projects: Project[] = [
  {
    slug: 'noga-dog',
    name: 'Нога дог',
    image: '/images/projects/noga-dog.jpg',
    description:
      'Нога, о которой мечтает каждая собака (и кошка). ' +
      'Пока вы сидите с чашкой кофе, Йорк ищет, обо что бы потереться. ' +
      'Теперь есть отдельная нога для этого. Чесалка, массажёр и стачиватель ' +
      'когтей — в одном устройстве. Ваши штаны скажут спасибо.',
    badges: ['Оборудование'],
    url: 'https://nogadog.kimi.page/',
  },
  {
    slug: 'АвтоИмпортАналитика',
    name: 'АвтоИмпорт Аналитика',
    image: '/images/projects/avtoimport-analitika.jpg',
    description:
      'АвтоИмпорт Аналитика — выгоден ли привоз авто из-за рубежа. ' +
      'Аналитика рентабельности ввоза автомобилей в РФ и сравнение цен ' +
      'на внутреннем рынке.',
    badges: ['Поставка'],
    url: 'https://autoai.kimi.page/',
  },
  {
    slug: 'Аукцион-Аналитик',
    name: 'Аукцион-Аналитик',
    image: '/images/projects/auai.jpg',
    description:
      'Аукцион-Аналитик — выгоден ли выкуп авто с торгов. Аналитика лотов ' +
      'с аукционов: расчёт маржи по моделям, годам и городам, вердикт ' +
      'по каждому лоту с учётом доставки и всех затрат.',
    badges: ['Поставка'],
    url: 'https://auai.kimi.page/',
  },
  {
    slug: 'ТишеДОГ',
    name: 'ТишеДОГ',
    image: '/images/projects/tishedog.jpg',
    description:
      'ТишеДОГ — умный лежак для собак, которые храпят. Комфортный сон ' +
      'для питомца и тишина для хозяина.',
    badges: ['Оборудование'],
    url: 'https://tishedog.kimi.page/',
  },
  {
    slug: 'Умник-без-кофеина',
    name: 'Умник без кофеина',
    image: '/images/projects/umnik.jpg',
    description:
      'Умник без кофеина (УМНИКУМ) — ноотропный напиток для концентрации ' +
      'и ясности ума. Ровная энергия без кофеина, нервозности и откатов.',
    badges: ['Поставка'],
    url: 'https://umnik.kimi.page/',
  },
  {
    slug: 'ZIPTOP-Эко-система',
    name: 'ZIPTOP Эко-система',
    image: '/images/projects/ziptop-eco.jpg',
    description:
      'ZIPTOP Эко-система — каталог запчастей для бытовой техники ' +
      'в Новосибирске. Единая экосистема проектов и сервисов ЗИПТОП.',
    badges: ['Партнёрство'],
    url: 'https://ziptop.kimi.page/',
  },
  {
    slug: 'Бильярд-Премиум',
    name: 'Бильярд Премиум',
    image: '/images/projects/billiard.jpg',
    description:
      'Бильярд Премиум — инвестиционная презентация бильярдного клуба. ' +
      'Концепция, экономика и потенциал премиального клуба.',
    badges: ['Инвестиции'],
    url: 'https://billiard.kimi.page/',
  },
  {
    slug: 'Расслаблетик',
    name: 'Расслаблетик',
    image: '/images/projects/rasslabletik.jpg',
    description:
      'Расслаблетик (ШТИЛЬ · STILLA) — будь спокоен и продуктивен. ' +
      'Спокойствие и фокус без потери эффективности.',
    badges: ['Поставка'],
    url: 'https://shtill.kimi.page/',
  },
  {
    slug: 'AI-OS-VITAMIN',
    name: 'AI-OS-VITAMIN',
    image: '/images/projects/vitamin.jpg',
    description:
      'AI-OS-VITAMIN — ритм, в котором работает твой день. Операционная ' +
      'система дня: энергия, фокус и распорядок.',
    badges: ['Поставка'],
    url: 'https://kodex.kimi.page/',
  },
  {
    slug: 'AI-OS-VITAMIN2',
    name: 'AI-OS-VITAMIN2',
    image: '/images/projects/vitamin2.jpg',
    description:
      'AI-OS-VITAMIN2 — система дня в 4 банках. Обновлённая версия ' +
      'витаминной AI-OS: полный цикл поддержки дня.',
    badges: ['Поставка'],
    url: 'https://ritmus.kimi.page/',
  },
  {
    slug: 'Зеркальная-жизнь-и-AI',
    name: 'Зеркальная жизнь и AI',
    image: '/images/projects/marsai.jpg',
    description:
      'Зеркальная жизнь и AI — вторая хиральность: Марс как естественный ' +
      'биоконтинент. Исследовательский проект о зеркальной биологии и AI.',
    badges: ['Исследование'],
    url: 'https://marsai.kimi.page/',
  },
  {
    slug: 'Банк-Максима',
    name: 'Банк Максима',
    image: '/images/projects/bankmaxima.jpg',
    description:
      'Банк Максима — финансовая надёжность для бизнеса. РКО, ВЭД ' +
      'и банковские гарантии для компаний.',
    badges: ['Финтех'],
    url: 'https://bankmaxima.kimi.page/',
  },
  {
    slug: 'NOEMA-AGI-UDI',
    name: 'NOEMA Игра об AGI+UDI',
    image: '/images/projects/noema.jpg',
    description:
      'NOEMA — игра об AGI и UDI. «Протокол изобилия»: интерактивное ' +
      'исследование искусственного интеллекта и универсального базового дохода.',
    badges: ['Игра'],
    url: 'https://noemas.kimi.page/',
  },
  {
    slug: '3D-FLUX-MATRIX',
    name: '3D FLUX MATRIX',
    image: '/images/projects/flux3d.jpg',
    description:
      '3D FLUX MATRIX — от материалов к устройствам. Интерактивная ' +
      '3D-визуализация технологической цепочки FLUX.',
    badges: ['Исследование'],
    url: 'https://3dflux.kimi.page/',
  },
];
