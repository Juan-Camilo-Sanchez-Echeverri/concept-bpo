import { combineReducers, configureStore } from '@reduxjs/toolkit';
import type { Action } from '@reduxjs/toolkit';

import { tenantReducer } from './slices/tenant.slice';
import { authReducer } from './slices/auth.slice';

const RESET_STORE = 'store/reset' as const;

export const resetStore = () => ({ type: RESET_STORE });

const appReducer = combineReducers({
  tenant: tenantReducer,
  auth: authReducer,
});

const rootReducer = (
  state: ReturnType<typeof appReducer> | undefined,
  action: Action,
): ReturnType<typeof appReducer> => {
  if (action.type === RESET_STORE) {
    return appReducer(undefined, action);
  }

  return appReducer(state, action);
};

export const store = configureStore({ reducer: rootReducer });

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
