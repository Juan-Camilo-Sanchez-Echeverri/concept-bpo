import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { Tenant } from '@/types';

interface TenantState {
  id: string | null;
  slug: string | null;
  name: string | null;
}

const initialState: TenantState = { id: null, slug: null, name: null };

const tenantSlice = createSlice({
  name: 'tenant',
  initialState,
  reducers: {
    setTenant: (state, action: PayloadAction<Tenant>) => {
      state.id = action.payload.id;
      state.slug = action.payload.slug;
      state.name = action.payload.name;
    },
    clearTenant: () => initialState,
  },
});

export const { setTenant, clearTenant } = tenantSlice.actions;

export const tenantReducer = tenantSlice.reducer;
