import { useEffect } from 'react'
import { motion } from 'framer-motion'
import './TextAnimation.css'

const TextAnimation = ({ stage, onStageComplete }) => {
  useEffect(() => {
    const timers = {
      0: 3500,  // "Halith - Nandhana" display
      1: 3500,  // Fade out "lith" and "ndhana"
      2: 2800,  // Form "Hana"
      3: 3500,  // "En Nandhana" appears
      4: 3000,  // Heart burst
    }

    const timer = setTimeout(() => {
      onStageComplete()
    }, timers[stage] || 2000)

    return () => clearTimeout(timer)
  }, [stage, onStageComplete])

  return (
    <div className="text-animation">
      {/* Stage 0: Full names appear */}
      {stage === 0 && (
        <motion.div
          className="stage-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          <h1 className="main-text gradient-text">
            Halith - Nandhana
          </h1>
        </motion.div>
      )}

      {/* Stage 1: Fade out middle parts */}
      {stage === 1 && (
        <motion.div className="stage-container">
          <h1 className="main-text">
            <motion.span
              className="gradient-text"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
            >
              Ha
            </motion.span>
            <motion.span
              className="fade-out-text"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            >
              lith
            </motion.span>
            <motion.span
              className="dash"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            >
              {' '}-{' '}
            </motion.span>
            <motion.span
              className="fade-out-text"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            >
              Nandha
            </motion.span>
            <motion.span
              className="gradient-text"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
            >
              na
            </motion.span>
          </h1>
        </motion.div>
      )}

      {/* Stage 2: Form "Hana" */}
      {stage === 2 && (
        <motion.div className="stage-container">
          <motion.h1 
            className="main-text"
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.span
              className="gradient-text"
              initial={{ x: 0 }}
              animate={{ x: 0 }}
            >
              Ha
            </motion.span>
            <motion.span
              className="gradient-text"
              initial={{ x: 150, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              na
            </motion.span>
          </motion.h1>
        </motion.div>
      )}

      {/* Stage 3: "En Nandhana" appears */}
      {stage === 3 && (
        <motion.div
          className="stage-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <motion.h1 
            className="main-text gradient-text en-nandhana"
            animate={{ 
              scale: [1, 1.02, 1],
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            En Nandhana
          </motion.h1>
          <motion.p
            className="subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
          >
            My Nandhana ❤️
          </motion.p>
        </motion.div>
      )}

      {/* Stage 4: Heart burst effect */}
      {stage === 4 && (
        <motion.div className="stage-container heart-burst">
          <motion.div
            className="burst-hearts"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="burst-heart"
                style={{
                  '--angle': `${(360 / 12) * i}deg`,
                }}
                initial={{ 
                  scale: 0,
                  x: 0,
                  y: 0,
                }}
                animate={{ 
                  scale: [0, 1, 0.8],
                  x: `${Math.cos((Math.PI * 2 * i) / 12) * 150}px`,
                  y: `${Math.sin((Math.PI * 2 * i) / 12) * 150}px`,
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.05,
                  ease: "easeOut"
                }}
              >
                {i % 2 === 0 ? '💙' : '🧡'}
              </motion.div>
            ))}
          </motion.div>
          
          <motion.h2
            className="surprise-text gradient-text"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8, type: "spring" }}
          >
            Surprise!
          </motion.h2>
        </motion.div>
      )}
    </div>
  )
}

export default TextAnimation
