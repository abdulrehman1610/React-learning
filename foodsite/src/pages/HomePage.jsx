import { useOutletContext } from 'react-router-dom'
import Hero from '../components/Hero/Hero'
import About from '../components/About/About'

export default function HomePage() {
  const { addToCart } = useOutletContext()

  return (
    <div className="home-page">
      <Hero onQuickAdd={addToCart} />
      <About />
    </div>
  )
}
