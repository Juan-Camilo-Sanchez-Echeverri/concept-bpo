import { useState, type FC, type InputHTMLAttributes } from 'react';

import clsx from 'clsx';

import type { FieldStatus } from '@/types';

import { EyeIcon, EyeOffIcon } from './Icons';

interface StyledInputProps extends InputHTMLAttributes<HTMLInputElement> {
  status?: FieldStatus;
}

export const StyledInput: FC<StyledInputProps> = ({
  status = 'idle',
  className,
  type,
  ...props
}) => {
  const isPassword = type === 'password';
  const [visible, setVisible] = useState(false);

  const inputType = isPassword ? (visible ? 'text' : 'password') : type;

  return (
    <div className="relative w-full">
      <input
        className={clsx(
          'w-full rounded-xl border-2 px-4 py-3 pr-12 text-sm shadow-sm outline-none',
          'transition-all duration-200 focus:shadow-md focus:ring-4 focus:ring-brand/10',
          {
            'border-zinc-200 bg-white text-zinc-800 placeholder:text-zinc-400':
              status === 'idle',
            'border-brand/40 bg-brand-pale text-zinc-900': status === 'valid',
            'border-red-300 bg-red-50 text-zinc-900': status === 'error',
          },
          className,
        )}
        type={inputType}
        {...props}
      />

      {isPassword && (
        <button
          type="button"
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          onClick={() => setVisible((v) => !v)}
          className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-700"
        >
          {visible ? (
            <EyeOffIcon className="size-5" />
          ) : (
            <EyeIcon className="size-5" />
          )}
        </button>
      )}
    </div>
  );
};
