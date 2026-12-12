import { StrictMode } from 'react';
import { Capacitor } from '@capacitor/core';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';

if (
  !Capacitor.isNativePlatform() &&
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  window.location.protocol.startsWith('http')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              window.dispatchEvent(new CustomEvent('oracle-sw-update'));
            }
          });
        });
      })
      .catch(() => {
        // Ignore SW registration failure on unsupported/offline previews
      });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
const bootWin = window as unknown as {
  __ORACLE_BOOT_OK?: boolean;
  __ORACLE_DISMISS_BOOT_DIAG?: () => void;
};
bootWin.__ORACLE_BOOT_OK = true;
bootWin.__ORACLE_DISMISS_BOOT_DIAG?.();
