import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import './i18n';
import './styles/main.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

const rootEl = document.documentElement;
rootEl.classList.remove('js-boot');
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    rootEl.classList.add('theme-ready');
  });
});
