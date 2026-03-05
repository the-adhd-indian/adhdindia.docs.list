import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Import CSS files - Order matters!
import './assets/css/theme.css'          // Theme variables first
import './assets/css/base.css'           // Base styles second
import './index.css'                     // Vite default styles third (moved earlier so app components can override)
import './assets/css/components.css'     // Component styles last (should win)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Run a one-time style audit in the browser (exposed as window.styleDebug.run())
// Useful for debugging layout issues on first load.
import { auditStyles } from './utils/styleDebug';
try {
  if (typeof window !== 'undefined') {
    // run after mount
    setTimeout(() => {
      if (window.styleDebug && typeof window.styleDebug.run === 'function') window.styleDebug.run();
      else if (typeof auditStyles === 'function') auditStyles();
    }, 300);
  }
} catch (e) {
  // swallow errors so debug helper can't break the app
  console.debug('styleDebug failed to run', e);
}
