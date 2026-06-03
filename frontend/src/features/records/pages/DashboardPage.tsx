import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { resetStore } from '@/store';

import { ROUTES } from '@/app/router/paths';

import { StyledInput } from '@/components/ui/StyledInput';
import { Toast } from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';

import { useRecordsList } from '@/features/records/actions/queries/useRecordsList';
import { useRecordsFilter } from '@/features/records/hooks/useRecordsFilter';
import { RecordsTable } from '@/features/records/components/RecordsTable';
import { CreateRecordForm } from '@/features/records/components/CreateRecordForm';

const PAGE_SIZE = 10;

export const DashboardPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { showToast, toastProps } = useToast();

  const tenantName = useAppSelector((s) => s.tenant.name);
  const user = useAppSelector((s) => s.auth.user);

  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useRecordsList({
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  const { filter, setFilter, filtered } = useRecordsFilter(data?.data ?? []);

  const tableData = data ? { ...data, data: filtered } : undefined;

  const handleLogout = () => {
    dispatch(resetStore());
    navigate(ROUTES.login);
  };

  const handleCreated = (name: string) => {
    setShowForm(false);
    showToast(`Registro creado: ${name}`, 'success');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-zinc-900">{tenantName}</h1>
          {user && (
            <span className="text-xs text-zinc-500">
              {user.email} — <strong className="font-semibold">{user.role}</strong>
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm text-zinc-700 transition hover:bg-zinc-100"
        >
          Cerrar sesión
        </button>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 p-6">
        <div className="mb-4 flex flex-wrap gap-3">
          <StyledInput
            type="text"
            placeholder="Filtrar por nombre..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="flex-1"
          />
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-accent"
          >
            {showForm ? 'Cancelar' : '+ Nuevo Registro'}
          </button>
        </div>

        {showForm && <CreateRecordForm onCreated={handleCreated} />}

        <RecordsTable
          data={tableData}
          isLoading={isLoading}
          page={page}
          limit={PAGE_SIZE}
          onPageChange={setPage}
        />
      </main>

      <Toast {...toastProps} />
    </div>
  );
};
