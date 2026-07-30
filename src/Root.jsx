import { createRoot } from 'react-dom/client';
import './index.css';
import Root from './Root';
import { registerSW } from './utils/serviceWorker';
import { reportWebVitals } from './utils/webVitals';

// Enregistrement du Service Worker
registerSW();

// Rendu racine
const container = document.getElementById('root');

if (!container) {
  console.error('❌ Élément #root introuvable !');
} else {
  console.log('✅ #root trouvé, montage de React...');
  
  const root = createRoot(container);
  root.render(<Root />);
}

// Mesure des performances
reportWebVitals(console.log);