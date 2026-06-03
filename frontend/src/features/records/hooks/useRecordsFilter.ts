import { useMemo, useState } from 'react';

import { useDebounce } from '@/hooks/useDebounce';

import type { RecordItem } from '@/features/records/types/record.types';

export const useRecordsFilter = (records: RecordItem[]) => {
  const [filter, setFilter] = useState('');
  const debouncedFilter = useDebounce(filter, 300);

  const filtered = useMemo(() => {
    const term = debouncedFilter.trim().toLowerCase();

    if (!term) return records;

    return records.filter((record) => record.name.toLowerCase().includes(term));
  }, [records, debouncedFilter]);

  return { filter, setFilter, filtered };
};
