const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null;
};

export const getErrorMessage = (err: unknown): string => {
  if (isRecord(err) && isRecord(err.response) && isRecord(err.response.data)) {
    const { error } = err.response.data;

    if (typeof error === 'string' && error.trim().length > 0) {
      return error;
    }
  }

  return 'Ocurrió un error inesperado. Intenta de nuevo.';
};
