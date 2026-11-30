import { motion } from 'framer-motion'
import './FinalMessage.css'

const FinalMessage = () => {
  return (
    <motion.div
      className="final-message"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.8, ease: "easeOut" }}
    >
      <motion.div
        className="birthday-card"
        animate={{ 
          rotateY: [0, 5, -5, 0],
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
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

        <motion.h1
          className="birthday-title gradient-text"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
        >
          Happy Birthday
        </motion.h1>

        <motion.div
          className="name-container"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
        >
          <h2 className="birthday-name gradient-text">Nandhana</h2>
          <motion.div
            className="heart-decoration"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            💙🧡
          </motion.div>
        </motion.div>

        <motion.div
          className="message-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1.2, ease: "easeOut" }}
        >
          <p className="birthday-message">
            Wishing you a day filled with love,
            <br />
            joy, and unforgettable moments
          </p>
          <p className="birthday-message special">
            You make every day brighter ✨
          </p>
        </motion.div>

        <motion.div
          className="from-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1.5, ease: "easeOut" }}
        >
          <p className="from-text">With all my love,</p>
          <p className="from-name gradient-text">Halith</p>
        </motion.div>

        <motion.div
          className="floating-hearts"
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="floating-heart"
              style={{
                left: `${15 + i * 15}%`,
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
                delay: i * 0.7,
                ease: "easeOut"
              }}
            >
              {i % 2 === 0 ? '💙' : '🧡'}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default FinalMessage
