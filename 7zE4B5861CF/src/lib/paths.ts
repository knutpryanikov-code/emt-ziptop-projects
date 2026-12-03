/**
 * Хелпер для построения путей с учётом base '/проекты'.
 * Внутренние ссылки и ассеты public/ — только через withBase(),
 * никогда не хардкодить '/images/...' или '/about' (см. agents.md §2.2).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`.replace(/([^:])\/\/+/g, '$1/');
}

/**
 * Ссылки на основной сайт ЗИПТОП (корневые, БЕЗ base):
 * /ru/index.html, /zh/index.html, /подключиться — см. agents.md §2.2.
 */
export function mainSite(path: string): string {
  return path.startsWith('/') ? path : `/${path}`;
}
