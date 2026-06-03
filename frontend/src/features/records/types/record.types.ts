import type { OffsetPaginationParams } from '@/types';

export interface RecordItem {
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  created_at: string;
}

export type GetRecordsParams = OffsetPaginationParams;

export interface CreateRecordPayload {
  name: string;
  description?: string;
}
