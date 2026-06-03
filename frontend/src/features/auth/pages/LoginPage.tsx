import type { FormEvent } from 'react';

import { Navigate, useNavigate } from 'react-router-dom';

import { useAppSelector } from '@/store/hooks';

import { Field } from '@/components/ui/Field';
import { StyledInput } from '@/components/ui/StyledInput';

import { ROUTES } from '@/app/router/paths';

import { getErrorMessage } from '@/utils/error.utils';

import type { FieldStatus } from '@/types';

import { useLogin } from '@/features/auth/actions/mutations/useLogin';
import { useLoginForm } from '@/features/auth/hooks/useLoginForm';

const fieldStatus = (touched: boolean, valid: boolean): FieldStatus => {
  return touched ? (valid ? 'valid' : 'error') : 'idle';
};

export const LoginPage = () => {
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const {
    values,
    setSlug,
    setEmail,
    setPassword,
    touched,
    setTouched,
    touchAll,
    validity,
  } = useLoginForm();

  const token = useAppSelector((s) => s.auth.token);
  const tenantSlug = useAppSelector((s) => s.tenant.slug);

  if (token && tenantSlug) {
    return <Navigate to={ROUTES.dashboard(tenantSlug)} replace />;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    touchAll();

    if (!validity.isFormValid) return;

    loginMutation.mutate(values, {
      onSuccess: ({ tenant }) => navigate(ROUTES.dashboard(tenant.slug)),
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="card w-full max-w-md p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Concept BPO</h1>
          <p className="mt-1 text-sm text-zinc-500">Acceso Multi-Tenant</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {loginMutation.isError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {getErrorMessage(loginMutation.error)}
            </p>
          )}

          <Field label="Empresa (slug)" required htmlFor="login-slug">
            <StyledInput
              id="login-slug"
              type="text"
              placeholder="ej: acme"
              autoFocus
              value={values.slug}
              onChange={(e) => setSlug(e.target.value)}
              onBlur={() => setTouched((s) => ({ ...s, slug: true }))}
              status={fieldStatus(touched.slug, validity.isSlugValid)}
            />
          </Field>

          <Field label="Email" required htmlFor="login-email">
            <StyledInput
              id="login-email"
              type="email"
              placeholder="usuario@empresa.com"
              inputMode="email"
              value={values.email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((s) => ({ ...s, email: true }))}
              status={fieldStatus(touched.email, validity.isEmailValid)}
            />
          </Field>

          <Field label="Contraseña" required htmlFor="login-password">
            <StyledInput
              id="login-password"
              type="password"
              placeholder="••••••••"
              value={values.password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((s) => ({ ...s, password: true }))}
              status={fieldStatus(touched.password, validity.isPasswordValid)}
            />
          </Field>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loginMutation.isPending ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <div className="mt-6 rounded-lg bg-brand-pale p-3 text-xs text-zinc-700">
          <strong className="font-semibold">Datos de prueba:</strong>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            <li>
              <code className="rounded bg-white px-1 py-0.5">acme</code> /
              admin@acme.com / concept123
            </li>
            <li>
              <code className="rounded bg-white px-1 py-0.5">globex</code> /
              admin@globex.com / concept123
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
