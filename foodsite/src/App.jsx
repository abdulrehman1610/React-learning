import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar/NavBar'

export default function App() {
  const [cartCount, setCartCount] = useState(0)

  const addToCart = () => {
    setCartCount((prev) => prev + 1)
  }

  return (
    <div className="w-full min-h-svh p-3 md:p-4 flex flex-col">
      <NavBar cartCount={cartCount} />
      <main className="flex-1 w-full">
        <Outlet context={{ cartCount, addToCart }} />
      </main>
    </div>
  )
}
