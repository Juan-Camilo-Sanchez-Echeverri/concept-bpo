import type React from 'react';

/**
 * Respuesta paginada genérica — refleja EXACTAMENTE el contrato del backend
 * (paginación por offset). No se inventan campos `next`/`previous`: la
 * existencia de páginas adyacentes se deriva de `total`, `limit` y `offset`.
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

/** Definición declarativa de una columna de la tabla. */
export interface ColumnDef<T> {
  /** Clave única de la columna (no tiene que coincidir con un campo del modelo). */
  key: string;
  /** Texto del encabezado. */
  header: string;
  /** Render personalizado de celda; si se omite, se muestra `row[key]`. */
  cell?: (row: T, index: number) => React.ReactNode;
  /** Clases extra aplicadas a `th` y `td`. */
  className?: string;
  /** Alineación del contenido de la celda. */
  align?: 'left' | 'center' | 'right';
}

/** Props del DataTable genérico. */
export interface DataTableProps<T extends { id: string | number }> {
  columns: ColumnDef<T>[];
  /** Datos paginados; `undefined` mientras carga. */
  data: PaginatedResponse<T> | undefined;
  isLoading?: boolean;
  /** Página actual (1-based). */
  page: number;
  /** Elementos por página solicitados (para skeleton y cálculo de páginas). */
  limit: number;
  onPageChange: (page: number) => void;
  emptyMessage?: string;
  /** Filas alternadas (striped). */
  striped?: boolean;
  /** Efecto hover en filas. */
  hoverable?: boolean;
  onRowClick?: (row: T) => void;
  className?: string;
}
