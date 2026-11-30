import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import './HeroSection.css'

const FadeIn = ({ children, delay = 0, y = 40 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1.2,
      delay,
      ease: [0.25, 0.1, 0.25, 1]
    }}
  >
    {children}
  </motion.div>
)

const MagneticImage = ({ src, alt }) => {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const springConfig = { damping: 20, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    const distanceX = e.clientX - centerX
    const distanceY = e.clientY - centerY
    
    x.set(distanceX / 3)
    y.set(distanceY / 3)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className="magnetic-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <img src={src} alt={alt} className="hero-photo" loading="lazy" />
    </motion.div>
  )
}

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="hero-section">
      <div className="hero-content">
        {loaded && (
          <>
            <FadeIn delay={0}>
              <h1 className="hero-heading">
                <span className="happy">Happy </span>
                <span className="birthday">Birthday</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3} y={60}>
              <MagneticImage src="/hero.jpeg" alt="Nandhana" />
            </FadeIn>

            <FadeIn delay={0.5} y={60}>
              <h2 className="hero-name">
                Nandhana
              </h2>
            </FadeIn>

            <FadeIn delay={0.8} y={20}>
              <motion.div 
                className="scroll-indicator"
                animate={{
                  y: [0, 10, 0],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="scroll-line"></div>
                <span>Scroll to explore</span>
              </motion.div>
            </FadeIn>
          </>
        )}
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="float-element float-1"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        🧡
      </motion.div>

      <motion.div
        className="float-element float-2"
        animate={{
          y: [0, 40, 0],
          rotate: [0, -15, 0],
          scale: [1, 1.15, 1]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        💝
      </motion.div>

      <motion.div
        className="float-element float-3"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 12, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      >
        ✨
      </motion.div>

      <motion.div
        className="float-element float-4"
        animate={{
          y: [0, 35, 0],
          rotate: [0, -10, 0],
          scale: [1, 1.12, 1]
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5
        }}
      >
        🎂
      </motion.div>
    </section>
  )
}
