import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Silk from './components/Silk'

function App() {
  return (
    <div className="w-screen h-screen">
      <Silk color="#000000ff" speed={5} scale={1} />
    </div>
  )
}

export default App
