import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import './MessageSection.css'

export default function MessageSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2']
  })

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  return (
    <section ref={ref} className="message-section">
      <motion.div 
        className="message-card"
        style={{ scale, opacity }}
      >
        <motion.div
          className="card-glow"
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.h3
          className="message-title gradient-text"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          My Dearest Nandhana
        </motion.h3>

        <motion.div
          className="message-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <p className="message-text">
            Wishing you a day filled with love, joy, and unforgettable moments.
          </p>
          <p className="message-text">
            You make every day brighter with your smile, your laughter, and your beautiful soul.
          </p>
          <p className="message-text special">
            May this year bring you endless happiness, success in everything you do, 
            and all the dreams your heart desires. ✨
          </p>
        </motion.div>

        <motion.div
          className="signature-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1.5 }}
        >
          <p className="from-text">With all my love,</p>
          <p className="signature">Halith</p>
        </motion.div>

        <motion.div className="floating-hearts">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="floating-heart"
              style={{
                left: `${15 + i * 12}%`,
              }}
              animate={{
                y: [-20, -100],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
                rotate: [0, 360],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.6,
                ease: "easeOut"
              }}
            >
              🧡
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
