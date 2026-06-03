import { api } from '@/lib/http';

import type { PaginatedResponse } from '@/types';

import type {
  CreateRecordPayload,
  GetRecordsParams,
  RecordItem,
} from '@/features/records/types/record.types';

export const getRecords = async (
  params: GetRecordsParams,
): Promise<PaginatedResponse<RecordItem>> => {
  const { data } = await api.get<PaginatedResponse<RecordItem>>('/records', {
    params,
  });

  return data;
};

export const createRecord = async (
  payload: CreateRecordPayload,
): Promise<RecordItem> => {
  const { data } = await api.post<RecordItem>('/records', payload);

  return data;
};
