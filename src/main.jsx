import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './components/routes/Routes.jsx'
import StatsContext from './context/StatsContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <StatsContext>
      <RouterProvider router={router}/>
    </StatsContext>
    
  </StrictMode>,
)
