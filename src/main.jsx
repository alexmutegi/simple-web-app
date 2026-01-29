/**
 * Application entry: mounts the React tree and loads global styles.
 * Vite uses this file as the module entry (see index.html).
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
