import type { FC, ReactNode } from 'react';

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  htmlFor?: string;
  children: ReactNode;
}

export const Field: FC<FieldProps> = ({
  label,
  required = false,
  error,
  htmlFor,
  children,
}) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={htmlFor}
      className="flex items-center gap-1 text-xs font-semibold text-zinc-600"
    >
      {required && <span className="text-red-500">*</span>}
      {label}
    </label>
    {children}
    {error && <span className="text-xs text-red-500">{error}</span>}
  </div>
);
