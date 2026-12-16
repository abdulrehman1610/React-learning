import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider , createBrowserRouter } from 'react-router-dom'
import Layout from './Layout.jsx'
// import App from './App.jsx'
import {Home , About , Contact} from './components/index.js'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {path : "",
        element: <Home/>
      },
      { 
        path:"about",
        element:<About/>
      },
      {
        path:"contact",
        element:<Contact/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
