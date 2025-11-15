import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './assets/styles/index.css'
import './assets/styles/signup.css'
import Index from './pages/Index.jsx'
import Signin from './pages/Signin.jsx'
import Signup from './pages/Signup.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import App from './App.jsx'
const router = createBrowserRouter([
  { path: '/', element: <Index /> },
  {path :'/signin', element: <Signin />},
  {path :'/signup', element: <Signup />},
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />

  </StrictMode>,
)
