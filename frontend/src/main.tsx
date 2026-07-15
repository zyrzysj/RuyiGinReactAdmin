import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import BackgroundEffects from './components/BackgroundEffects.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BackgroundEffects particles={true} blob={true} parallax3d={true} />
    <App />
  </StrictMode>,
)
