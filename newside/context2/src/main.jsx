import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createContext } from 'react'
export const mystore = createContext();
const c=0;
createRoot(document.getElementById('root')).render(
  <mystore.Provider value={c}>
    <App />
  </mystore.Provider>,
)
