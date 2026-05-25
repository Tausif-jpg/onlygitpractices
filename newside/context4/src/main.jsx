import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createContext } from 'react'
export const setr=createContext()
const c=9
createRoot(document.getElementById('root')).render(
  <setr.Provider value={c}>
    <App />
  </setr.Provider>,
)
