import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import './ReasonsSection.css'

const reasons = [
  {
    text: "The way you make ordinary moments feel extraordinary",
    emoji: "❤️"
  },
  {
    text: "How you understand me without words",
    emoji: "❤️"
  },
  {
    text: "Your presence makes everything better",
    emoji: "❤️"
  },
  {
    text: "The comfort I find in your existence",
    emoji: "❤️"
  },
  {
    text: "Your care makes me feel special",
    emoji: "🤗"
  },
  {
    text: "Everything about you is perfect",
    emoji: "🌟"
  }
]

const ReasonCard = ({ reason, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once: true,
    margin: "-100px",
    amount: 0.3
  })

  return (
    <motion.div
      ref={ref}
      className="reason-card"
      initial={{ opacity: 0, y: 80, scale: 0.95 }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0, 
        scale: 1 
      } : { 
        opacity: 0, 
        y: 80, 
        scale: 0.95 
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 0.8, 0.3, 1]
      }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.2)",
        transition: { duration: 0.3 }
      }}
    >
      <div className="reason-emoji">{reason.emoji}</div>
      <p className="reason-text">{reason.text}</p>
    </motion.div>
  )
}

export default function ReasonsSection() {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.5 })
  const isSubtitleInView = useInView(subtitleRef, { once: true, amount: 0.5 })

  return (
    <section className="reasons-section">
      <div className="reasons-container">
        <motion.h2 
          ref={titleRef}
          className="reasons-title"
          initial={{ opacity: 0, y: 50 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1, ease: [0.22, 0.8, 0.3, 1] }}
        >
          100 Reasons I Love You
        </motion.h2>

        <motion.p 
          ref={subtitleRef}
          className="reasons-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={isSubtitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 0.8, 0.3, 1] }}
        >
          But here are the most important ones...
        </motion.p>

        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <ReasonCard key={index} reason={reason} index={index} />
          ))}
        </div>

        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
