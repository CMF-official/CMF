import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

declare global {
  interface Window {
    __firebase_config?: string;
    __app_id?: string;
  }
}

if (import.meta.env.VITE_FIREBASE_CONFIG) {
  window.__firebase_config = import.meta.env.VITE_FIREBASE_CONFIG;
}
if (import.meta.env.VITE_APP_ID) {
  window.__app_id = import.meta.env.VITE_APP_ID;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
