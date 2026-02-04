console.log('Main.tsx is executing!');
window.onerror = function (msg, url, line) {
  console.error('Global error:', msg, url, line);
}
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
