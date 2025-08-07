import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Contador from './pages/contador/Contador.jsx'
import FavoriteColor from './pages/cores/Cores.jsx'
import Car from './pages/carros/Carros.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />    
  </StrictMode>,
)
