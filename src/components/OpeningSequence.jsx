import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import './OpeningSequence.css'

const Countdown = ({ number }) => {
  if (!number) return null

  return (
    <motion.div
      className="countdown"
      initial={{ scale: 1.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {number}
    </motion.div>
  )
}

export default function OpeningSequence({ onComplete }) {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 2500),  // Show full names
      setTimeout(() => setStage(2), 5000),  // Fade middle parts
      setTimeout(() => setStage(3), 7500),  // Slide Ha + na → Hana
      setTimeout(() => setStage(4), 10000), // Show "My Nandhana"
      setTimeout(() => onComplete(), 12000) // Complete sequence
    ]

    return () => timers.forEach(timer => clearTimeout(timer))
  }, [onComplete])

  return (
    <div className="opening-sequence">
      <AnimatePresence mode="wait">
        {/* Stage 1: Full names "Halith - Nandhana" */}
        {stage === 1 && (
          <motion.div
            key="stage1"
            className="stage stage-1"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h1 className="full-names">
              <span className="name-part gradient-text">Halith</span>
              <span className="separator"> - </span>
              <span className="name-part gradient-text">Nandhana</span>
            </h1>
            <Countdown number={3} />
          </motion.div>
        )}

        {/* Stage 2: Fade out middle parts */}
        {stage === 2 && (
          <motion.div
            key="stage2"
            className="stage stage-2"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
          >
            <h1 className="fade-stage">
              {/* Ha from Halith */}
              <motion.span 
                className="keep-text gradient-text"
                animate={{ x: 0 }}
              >
                Ha
              </motion.span>
              
              {/* lith fades */}
              <motion.span
                className="fade-text"
                animate={{ opacity: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                lith
              </motion.span>

              {/* Dash fades */}
              <motion.span
                className="separator fade-text"
                animate={{ opacity: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                {' '}-{' '}
              </motion.span>

              {/* Nandha fades */}
              <motion.span
                className="fade-text"
                animate={{ opacity: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                Nandha
              </motion.span>

              {/* na from Nandhana */}
              <motion.span 
                className="keep-text gradient-text"
                animate={{ x: 0 }}
              >
                na
              </motion.span>
            </h1>
            <Countdown number={2} />
          </motion.div>
        )}

        {/* Stage 3: Slide Ha + na → Hana */}
        {stage === 3 && (
          <motion.div
            key="stage3"
            className="stage stage-3"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
          >
            <div className="slide-container">
              {/* Ha slides from left */}
              <motion.span
                className="slide-text gradient-text ha-text"
                initial={{ x: -200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.22, 0.8, 0.3, 1],
                  delay: 0.2
                }}
              >
                Ha
              </motion.span>

              {/* na slides from right */}
              <motion.span
                className="slide-text gradient-text na-text"
                initial={{ x: 200, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ 
                  duration: 1.2, 
                  ease: [0.22, 0.8, 0.3, 1],
                  delay: 0.2
                }}
              >
                na
              </motion.span>
            </div>
            <Countdown number={1} />
          </motion.div>
        )}

        {/* Stage 4: Show "Hana" + "My Nandhana" below - NO HEARTS */}
        {stage >= 4 && (
          <motion.div
            key="stage4"
            className="stage stage-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.h1 
              className="final-hana"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                duration: 1,
                ease: [0.22, 0.8, 0.3, 1]
              }}
            >
              Hana
            </motion.h1>

            <motion.p
              className="my-nandhana"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 1.2,
                delay: 0.5,
                ease: [0.22, 0.8, 0.3, 1]
              }}
            >
              My Nandhana
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
