import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import HomePage from './pages/HomePage.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: (
          <PlaceholderPage
            title="Our Story"
            subtitle="Big flavours, fresh ingredients, and zero boring bites — full story page coming up."
          />
        ),
      },
      {
        path: 'menu',
        element: (
          <PlaceholderPage
            title="Our Menu"
            subtitle="Full burger lineup and sides are coming next."
          />
        ),
      },
      {
        path: 'order',
        element: (
          <PlaceholderPage
            title="Order Now"
            subtitle="Build your smash burger order here — coming up next."
          />
        ),
      },
      {
        path: 'cart',
        element: (
          <PlaceholderPage
            title="Your Bag"
            subtitle="Review your stacked burgers before checkout."
          />
        ),
      },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
