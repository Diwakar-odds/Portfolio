import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

console.log(
  '%c DIWAKAR CHAURASIA // PYTHON & AI SYSTEMS ENGINEER ',
  'background:#0B0B0A;color:#FF6338;border:1px solid #FF6338;padding:4px 8px;font-family:monospace;font-weight:bold;'
);
console.log(
  '%c Press Ctrl+K / Cmd+K for Command Palette or inspect GitHub: https://github.com/Diwakar-odds ',
  'color:#B4AFA3;font-family:monospace;'
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
