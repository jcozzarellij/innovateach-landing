import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/encode-sans-semi-condensed/500.css'
import '@fontsource/encode-sans-semi-condensed/700.css'
import '@fontsource/encode-sans-semi-condensed/800.css'
import '@fontsource-variable/encode-sans'
import '@fontsource/montserrat/600.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
