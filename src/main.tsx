import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import { PWAProvider } from './context/PWAContext';

import './styles/main.scss';

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <PWAProvider>
      <App />
    </PWAProvider>
  </React.StrictMode>
);