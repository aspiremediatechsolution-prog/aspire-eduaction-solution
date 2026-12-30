import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/style.css';
import './styles/responsive.css';
import './styles/aspire-redesign.css';
import './styles/luxury-theme.css';
import './styles/scroll-motion.css';
import './styles/aspire-refresh.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
