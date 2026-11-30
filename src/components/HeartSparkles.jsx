import { motion, AnimatePresence } from 'framer-motion'
import './HeartSparkles.css'

export default function HeartSparkles({ sparkles }) {
  return (
    <AnimatePresence>
      {sparkles.map((sparkle) => {
        const randomRotation = Math.random() * 360
        const randomScale = 0.6 + Math.random() * 0.6
        const randomX = (Math.random() - 0.5) * 100
        const randomY = (Math.random() - 0.5) * 100

        return (
          <motion.div
            key={sparkle.id}
            className="heart-sparkle"
            style={{
              left: sparkle.x,
              top: sparkle.y,
            }}
            initial={{ 
              scale: 0, 
              rotate: 0,
              opacity: 1 
            }}
            animate={{ 
              scale: [0, randomScale, 0],
              rotate: randomRotation,
              x: randomX,
              y: randomY,
              opacity: [0, 1, 0]
            }}
            exit={{ 
              scale: 0,
              opacity: 0 
            }}
            transition={{
              duration: 1.5,
              ease: "easeOut"
            }}
          >
            <div className="heart-icon">
              🧡
            </div>
            
            {/* Sparkle particles */}
            <div className="sparkle-particle sparkle-1"></div>
            <div className="sparkle-particle sparkle-2"></div>
            <div className="sparkle-particle sparkle-3"></div>
            <div className="sparkle-particle sparkle-4"></div>
          </motion.div>
        )
      })}
    </AnimatePresence>
  )
}
