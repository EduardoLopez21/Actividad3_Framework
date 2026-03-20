import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // ¡ESTE ES EL ÚNICO CSS QUE DEBE ESTAR!
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)