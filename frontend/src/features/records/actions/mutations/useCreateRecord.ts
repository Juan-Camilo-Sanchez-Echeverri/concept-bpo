import { useMutation, useQueryClient } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/lib/query-keys';

import { createRecord } from '@/features/records/api/records.api';

export const useCreateRecord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRecord,
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.records.all,
      });
    },
  });
};
