import { DataTable } from '@/components/ui/DataTable';

import type { ColumnDef, PaginatedResponse } from '@/types';

import { formatDate } from '@/utils/date.utils';

import type { RecordItem } from '@/features/records/types/record.types';

interface Props {
  data: PaginatedResponse<RecordItem> | undefined;
  isLoading: boolean;
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
}

const columns: ColumnDef<RecordItem>[] = [
  { key: 'name', header: 'Nombre', cell: (row) => row.name },
  {
    key: 'description',
    header: 'Descripción',
    cell: (row) => row.description || '—',
  },
  {
    key: 'created_at',
    header: 'Fecha',
    align: 'right',
    cell: (row) => formatDate(row.created_at),
  },
];

export const RecordsTable = ({
  data,
  isLoading,
  page,
  limit,
  onPageChange,
}: Props) => (
  <DataTable
    columns={columns}
    data={data}
    isLoading={isLoading}
    page={page}
    limit={limit}
    onPageChange={onPageChange}
    emptyMessage="No hay registros que mostrar."
  />
);
