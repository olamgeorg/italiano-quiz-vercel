import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Register Progressive Web App Service Worker for offline capability
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('PWA Service Worker registriert!', reg.scope))
      .catch(err => console.warn('PWA SW Fehlgeschlagen:', err));
  });
} else if ('serviceWorker' in navigator) {
  // In dev mode, we can register as well or skip. Let's register to verify
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('PWA SW registered in Dev!', reg.scope))
      .catch(err => console.warn('PWA SW failed:', err));
  });
}

