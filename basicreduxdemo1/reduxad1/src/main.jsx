import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { Provider } from 'react-redux'
import { store } from './redux/store'   // ✅ STORE IMPORT

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>   {/* ✅ APP KO STORE DIYA */}
      <App />
    </Provider>
  </StrictMode>,
)