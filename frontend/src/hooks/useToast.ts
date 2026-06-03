import { useCallback, useState } from 'react';

type ToastType = 'success' | 'error' | 'info';

interface ToastState {
  message: string;
  type: ToastType;
}

export const useToast = () => {
  const [toast, setToast] = useState<ToastState>({ message: '', type: 'info' });

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    setToast({ message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast({ message: '', type: 'info' });
  }, []);

  return {
    showToast,
    toastProps: {
      show: Boolean(toast.message),
      message: toast.message,
      type: toast.type,
      onClose: hideToast,
    },
  } as const;
};
