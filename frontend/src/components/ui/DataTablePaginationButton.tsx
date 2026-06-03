import type { ButtonHTMLAttributes, FC } from 'react';

import clsx from 'clsx';

interface DataTablePaginationButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export const DataTablePaginationButton: FC<DataTablePaginationButtonProps> = ({
  active = false,
  className,
  children,
  ...props
}) => (
  <button
    type="button"
    className={clsx(
      'flex size-8 items-center justify-center rounded-lg text-xs font-semibold transition',
      'disabled:cursor-not-allowed disabled:opacity-40',
      active
        ? 'bg-brand text-white'
        : 'text-zinc-600 ring-1 ring-zinc-200 hover:bg-zinc-100',
      className,
    )}
    {...props}
  >
    {children}
  </button>
);
