import { useEffect, type FC } from 'react';

import clsx from 'clsx';

interface ToastProps {
  show: boolean;
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
  autoHideMs?: number;
}

const TYPE_CLASS = {
  success: 'bg-emerald-600',
  error: 'bg-red-600',
  info: 'bg-zinc-800',
} as const;

/** Notificación emergente con cierre automático opcional. */
export const Toast: FC<ToastProps> = ({
  show,
  message,
  type = 'info',
  onClose,
  autoHideMs = 4000,
}) => {
  useEffect(() => {
    if (!show || autoHideMs <= 0) return;

    const timer = setTimeout(onClose, autoHideMs);

    return () => clearTimeout(timer);
  }, [show, autoHideMs, onClose]);

  if (!show) return null;

  return (
    <div
      role="alert"
      className={clsx(
        'fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3',
        'text-sm font-medium text-white shadow-lg',
        TYPE_CLASS[type],
      )}
    >
      {message}
    </div>
  );
};
