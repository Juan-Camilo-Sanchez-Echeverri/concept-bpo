import type React from 'react';

import clsx from 'clsx';

import { DataTablePagination } from '@/components/ui/DataTablePagination';
import { DataTableSkeletonRow } from '@/components/ui/DataTableSkeletonRow';
import { InboxIcon } from '@/components/ui/Icons';

import type { DataTableProps } from '@/types';

import { DATA_TABLE_ALIGN_CLASS } from '@/utils/data-table.utils';

/**
 * Tabla genérica con estados de carga (skeleton), vacío y paginación.
 * Es agnóstica al dominio: las columnas se declaran vía `ColumnDef` y la
 * paginación se deriva del contrato del backend (`total` / `limit` / `offset`).
 */
export const DataTable = <T extends { id: string | number }>({
  columns,
  data,
  isLoading = false,
  page,
  limit,
  onPageChange,
  emptyMessage = 'No hay registros',
  striped = true,
  hoverable = true,
  onRowClick,
  className,
}: DataTableProps<T>) => {
  const rows = data?.data ?? [];
  const total = data?.total ?? 0;

  // Controles de paginación derivados del total del servidor.
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const from = rows.length > 0 ? (page - 1) * limit + 1 : 0;
  const to = (page - 1) * limit + rows.length;

  return (
    <div className={clsx('w-full', className)}>
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-zinc-200">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="bg-zinc-900 text-zinc-50">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={clsx(
                      'px-4 py-3 text-xs font-semibold tracking-wide uppercase whitespace-nowrap select-none',
                      DATA_TABLE_ALIGN_CLASS[column.align ?? 'left'],
                      column.className,
                    )}
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="text-zinc-800">
              {isLoading ? (
                Array.from({ length: limit }).map((_, index) => (
                  <DataTableSkeletonRow key={index} cols={columns.length} />
                ))
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3 text-zinc-400">
                      <InboxIcon className="size-10" />
                      <span className="text-sm font-medium">{emptyMessage}</span>
                    </div>
                  </td>
                </tr>
              ) : (
                rows.map((row, rowIndex) => (
                  <tr
                    key={row.id}
                    onClick={() => onRowClick?.(row)}
                    className={clsx(
                      'border-t border-zinc-100 transition-colors',
                      striped && rowIndex % 2 === 1 && 'bg-zinc-50',
                      hoverable && 'hover:bg-brand-pale',
                      onRowClick && 'cursor-pointer',
                    )}
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={clsx(
                          'px-4 py-3 whitespace-nowrap',
                          DATA_TABLE_ALIGN_CLASS[column.align ?? 'left'],
                          column.className,
                        )}
                      >
                        {column.cell
                          ? column.cell(row, rowIndex)
                          : ((row as Record<string, unknown>)[
                              column.key
                            ] as React.ReactNode)}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {!isLoading && total > 0 && (
        <DataTablePagination
          page={page}
          totalPages={totalPages}
          from={from}
          to={to}
          totalCount={total}
          hasPrevious={page > 1}
          hasNext={page < totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};
