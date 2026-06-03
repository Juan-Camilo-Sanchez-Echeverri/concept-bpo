import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/lib/query-keys';

import { getRecords } from '@/features/records/api/records.api';

import type { GetRecordsParams } from '@/features/records/types/record.types';

export const useRecordsList = (params: GetRecordsParams) => {
  return useQuery({
    queryKey: QUERY_KEYS.records.list(params),
    queryFn: () => getRecords(params),
  });
};
