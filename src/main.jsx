import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Weather from './component/Weather.jsx'
import './component/Weather.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Weather />
  </StrictMode>,
)
