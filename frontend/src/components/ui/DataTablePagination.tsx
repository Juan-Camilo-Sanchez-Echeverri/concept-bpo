import { DataTablePaginationButton } from '@/components/ui/DataTablePaginationButton';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';

import { buildPageRange } from '@/utils/data-table.utils';

interface DataTablePaginationProps {
  page: number;
  totalPages: number;
  from: number;
  to: number;
  totalCount: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onPageChange: (page: number) => void;
}

export const DataTablePagination = ({
  page,
  totalPages,
  from,
  to,
  totalCount,
  hasPrevious,
  hasNext,
  onPageChange,
}: DataTablePaginationProps) => {
  const pageItems = buildPageRange(page, totalPages);

  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 px-1 sm:flex-row">
      <p className="text-xs text-zinc-500">
        Mostrando{' '}
        <span className="font-semibold text-zinc-700">
          {from}-{to}
        </span>{' '}
        de <span className="font-semibold text-zinc-700">{totalCount}</span>{' '}
        registros
      </p>

      <div className="flex items-center gap-1">
        <DataTablePaginationButton
          onClick={() => onPageChange(page - 1)}
          disabled={!hasPrevious}
          aria-label="Página anterior"
        >
          <ChevronLeftIcon className="size-4" />
        </DataTablePaginationButton>

        {pageItems.map((item, index) =>
          item === '...' ? (
            <span
              key={`ellipsis-${index}`}
              className="px-2 text-xs text-zinc-400"
            >
              ...
            </span>
          ) : (
            <DataTablePaginationButton
              key={item}
              active={item === page}
              onClick={() => onPageChange(item)}
            >
              {item}
            </DataTablePaginationButton>
          ),
        )}

        <DataTablePaginationButton
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNext}
          aria-label="Página siguiente"
        >
          <ChevronRightIcon className="size-4" />
        </DataTablePaginationButton>
      </div>
    </div>
  );
};
