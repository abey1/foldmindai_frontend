import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import { AppProvider } from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <div className="flex min-h-0 flex-1 flex-col">
          <App />
        </div>
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
