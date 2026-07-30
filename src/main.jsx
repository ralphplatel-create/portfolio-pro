import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const container = document.getElementById('root');

if (!container) {
  console.error('❌ Élément #root introuvable !');
} else {
  console.log('✅ #root trouvé, montage de React...');
  
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

// ✅ Export vide pour Fast Refresh
export {};