export interface Project {
  /** URL-slug детальной страницы; если null — название без ссылки */
  slug: string | null;
  name: string;
  image: string; // путь относительно public/, подставлять через withBase()
  description: string; // 2–3 предложения
  badges: string[]; // 1–3 бейджа: Оборудование / Поставка / Партнёрство / Сертификация
}

export const projects: Project[] = [
  {
    slug: 'example-project',
    name: 'Пример проекта',
    image: '/images/projects/example.webp',
    description:
      'Поставка промышленного оборудования для производственной линии. ' +
      'Полный цикл: подбор, логистика, ввод в эксплуатацию.',
    badges: ['Оборудование', 'Поставка'],
  },
];
