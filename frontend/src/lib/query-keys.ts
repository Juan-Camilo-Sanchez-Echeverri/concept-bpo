type QueryParams = object;

export const QUERY_KEYS = {
  records: {
    all: ['records'] as const,
    list: (params: QueryParams) => ['records', params] as const,
  },
} as const;
