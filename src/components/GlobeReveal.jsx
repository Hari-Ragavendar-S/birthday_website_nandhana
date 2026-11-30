import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ErrorBoundary from './ErrorBoundary'
import Globe3D from './Globe3D'
import './GlobeReveal.css'

export default function GlobeReveal() {
  const [revealed, setRevealed] = useState(false)
  const audioRef = useRef(null)
  const hasPlayedRef = useRef(false)

  const handleReveal = () => {
    if (!revealed) {
      setRevealed(true)
      
      // Play audio only once for 21 seconds
      if (audioRef.current && !hasPlayedRef.current) {
        audioRef.current.currentTime = 0
        audioRef.current.play().catch(err => console.log('Audio play failed:', err))
        
        // Stop after 21 seconds
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current.currentTime = 0
          }
        }, 21000)
        
        hasPlayedRef.current = true
      }
    }
  }

  return (
    <section className="globe-reveal-section">
      {/* Hidden audio element */}
      <audio 
        ref={audioRef} 
        preload="auto"
        style={{ display: 'none' }}
      >
        <source src="/audio/nandhana-song.mp3" type="audio/mpeg" />
      </audio>

      <div className="globe-container">
        <AnimatePresence mode="wait">
          {!revealed ? (
            // Reveal Button
            <motion.div
              key="button"
              className="reveal-trigger"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2 
                className="reveal-title"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                My World
              </motion.h2>

              <motion.button
                className="reveal-button"
                onClick={handleReveal}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <span className="button-icon">🌍</span>
                <span className="button-text">Tap to Reveal</span>
                <motion.div
                  className="button-glow"
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.button>

              <motion.p
                className="reveal-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
              >
                
              </motion.p>
            </motion.div>
          ) : (
            // 3D Globe
            <motion.div
              key="globe"
              className="globe-display"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <motion.h3
                className="globe-title"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                My World
              </motion.h3>

              <ErrorBoundary>
                <Globe3D />
              </ErrorBoundary>

              <motion.p
                className="globe-instruction"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                Pinch to zoom • Swipe to rotate
              </motion.p>

              <motion.p
                className="globe-instruction-tap"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                Tap each continent to know what's in my world
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
