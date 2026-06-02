export interface Record {
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  created_at: Date;
}

export interface PaginatedResult {
  data: Record[];
  total: number;
  limit: number;
  offset: number;
}
