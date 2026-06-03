import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';

import { store } from '@/store';
import { router } from '@/app/router';

export const App = () => (
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
