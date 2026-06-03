import { useState, type FormEvent } from 'react';

import { Field } from '@/components/ui/Field';
import { StyledInput } from '@/components/ui/StyledInput';

import { getErrorMessage } from '@/utils/error.utils';

import { useCreateRecord } from '@/features/records/actions/mutations/useCreateRecord';

interface Props {
  onCreated: (name: string) => void;
}

export const CreateRecordForm = ({ onCreated }: Props) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const createMutation = useCreateRecord();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) return;

    createMutation.mutate(
      { name: trimmedName, description: description.trim() },
      {
        onSuccess: () => {
          setName('');
          setDescription('');
          onCreated(trimmedName);
        },
      },
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card mb-4 space-y-4 p-5"
      noValidate
    >
      <h3 className="text-base font-semibold text-zinc-900">Nuevo Registro</h3>

      {createMutation.isError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {getErrorMessage(createMutation.error)}
        </p>
      )}

      <Field label="Nombre" required htmlFor="record-name">
        <StyledInput
          id="record-name"
          type="text"
          placeholder="Nombre del registro"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </Field>

      <Field label="Descripción" htmlFor="record-description">
        <textarea
          id="record-description"
          rows={3}
          placeholder="Descripción opcional"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border-2 border-zinc-200 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:ring-4 focus:ring-brand/10"
        />
      </Field>

      <button
        type="submit"
        disabled={createMutation.isPending}
        className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        {createMutation.isPending ? 'Guardando...' : 'Crear Registro'}
      </button>
    </form>
  );
};
