import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Preloader from './components/sections/Preloader'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import Manifesto from './components/sections/Manifesto'
import Treatments from './components/sections/Treatments'
import Experience from './components/sections/Experience'
import Doctor from './components/sections/Doctor'
import Health from './components/sections/Health'
import Testimonials from './components/sections/Testimonials'
import Team from './components/sections/Team'
import Journey from './components/sections/Journey'
import Location from './components/sections/Location'
import FinalCTA from './components/sections/FinalCTA'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/sections/WhatsAppButton'
import GrainOverlay from './components/ui/GrainOverlay'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useSmoothScroll()

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {!loaded && <Preloader onComplete={handlePreloaderComplete} />}
      </AnimatePresence>

      {loaded && (
        <>
          <a href="#main-content" className="skip-link">
            Pular para o conteúdo principal
          </a>
          <GrainOverlay />
          <Header />
          <main id="main-content">
            <Hero />
            <Manifesto />
            <Treatments />
            <Experience />
            <Doctor />
            <Health />
            <Testimonials />
            <Team />
            <Journey />
            <Location />
            <FinalCTA />
          </main>
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </>
  )
}
