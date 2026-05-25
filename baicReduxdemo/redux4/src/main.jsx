import React from 'react'
import { createRoot } from 'react-dom/client'   // ✅ YE LINE ADD KARO
import App from './App.jsx'
import './index.css'

import { Provider } from 'react-redux'
import { rtstore } from './redux/store.js'

createRoot(document.getElementById('root')).render(
  <Provider store={rtstore}>
    <App />
  </Provider>
)