import { motion } from 'framer-motion'
import './HeartSparkle.css'

const HeartSparkle = ({ x, y }) => {
  const randomRotation = Math.random() * 360
  const randomScale = 0.5 + Math.random() * 0.8
  const randomX = (Math.random() - 0.5) * 100
  const randomY = (Math.random() - 0.5) * 100
  const isOrange = Math.random() > 0.5

  return (
    <motion.div
      className="heart-sparkle-container"
      style={{
        left: x,
        top: y,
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
      {/* Heart SVG */}
      <svg 
        className={`heart ${isOrange ? 'orange' : 'blue'}`}
        viewBox="0 0 32 32" 
        width="40" 
        height="40"
      >
        <path d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c1.011-9.938,14-8.903,14,0.454 C30,20.335,16,28.261,16,28.261z"/>
      </svg>

      {/* Sparkle particles */}
      <div className="sparkle-particle sparkle-1"></div>
      <div className="sparkle-particle sparkle-2"></div>
      <div className="sparkle-particle sparkle-3"></div>
      <div className="sparkle-particle sparkle-4"></div>
    </motion.div>
  )
}

export default HeartSparkle
