/** Mapea la alineación declarada de una columna a su clase de Tailwind. */
export const DATA_TABLE_ALIGN_CLASS = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const;

/**
 * Construye el rango de páginas a mostrar en la paginación, insertando
 * elipsis (`'...'`) cuando hay muchas páginas. Mantiene visibles la primera,
 * la última y las vecinas a la actual.
 */
export const buildPageRange = (
  current: number,
  total: number,
): (number | '...')[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | '...')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) {
    pages.push('...');
  }

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  if (end < total - 1) {
    pages.push('...');
  }

  pages.push(total);

  return pages;
};
