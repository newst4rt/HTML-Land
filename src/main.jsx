import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import '/src/styles/windi.css'
import '/src/styles/main.css'
import App from './App.jsx'
import 'virtual:windi.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
