import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { GlobalProvider } from '@eduPlatform/providers/index.tsx';
import { AppRoutes } from '@eduPlatform/routes';
import '@fontsource-variable/manrope';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GlobalProvider>
      <AppRoutes />
    </GlobalProvider>
  </React.StrictMode>,
);
