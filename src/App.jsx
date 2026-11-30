import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import OpeningSequence from './components/OpeningSequence'
import HeroSection from './components/HeroSection'
import MessageSection from './components/MessageSection'
import ReasonsSection from './components/ReasonsSection'
import GlobeReveal from './components/GlobeReveal'
import TimelineSection from './components/TimelineSection'
import HeartSparkles from './components/HeartSparkles'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [showOpening, setShowOpening] = useState(true)
  const [sparkles, setSparkles] = useState([])
  
  const { scrollYProgress } = useScroll()
  const backgroundGradient = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66, 1],
    [
      'linear-gradient(135deg, #F6A04D 0%, #E98242 100%)',
      'linear-gradient(135deg, #FFC58F 0%, #F6A04D 100%)',
      'linear-gradient(135deg, #F9DCC1 0%, #FFC58F 100%)',
      'linear-gradient(135deg, #E98242 0%, #A85D3B 100%)'
    ]
  )

  const handleClick = (e) => {
    const id = Date.now()
    const sparkle = {
      id,
      x: e.clientX,
      y: e.clientY,
    }
    setSparkles(prev => [...prev, sparkle])
    
    setTimeout(() => {
      setSparkles(prev => prev.filter(s => s.id !== id))
    }, 1500)
  }

  return (
    <>
      <AnimatePresence>
        {showOpening && (
          <OpeningSequence onComplete={() => setShowOpening(false)} />
        )}
      </AnimatePresence>

      {!showOpening && (
        <motion.div 
          className="app-container"
          style={{ background: backgroundGradient }}
          onClick={handleClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <HeroSection />
          <ReasonsSection />
          <GlobeReveal />
          <TimelineSection />
          <MessageSection />
          <Footer />
          
          <HeartSparkles sparkles={sparkles} />
        </motion.div>
      )}
    </>
  )
}

export default App
