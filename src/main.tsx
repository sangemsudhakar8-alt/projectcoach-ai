import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/playfair-display'
import '@fontsource-variable/instrument-sans'
import '@fontsource/source-code-pro/400.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/landing.css'
import './styles/auth.css'
import './styles/app.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
