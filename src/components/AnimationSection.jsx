import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import './AnimationSection.css'

export default function AnimationSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const textSequence = [
    { text: "Halith - Nandhana", delay: 0 },
    { text: "Ha", delay: 0.2, fade: "lith - Nandha" },
    { text: "Hana", delay: 0.4 },
    { text: "En Nandhana", delay: 0.6, subtitle: "My Nandhana" }
  ]

  return (
    <section ref={ref} className="animation-section">
      <div className="animation-container">
        {textSequence.map((item, index) => (
          <motion.div
            key={index}
            className="text-stage"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{
              duration: 1,
              delay: item.delay,
              ease: [0.25, 0.1, 0.25, 1]
            }}
          >
            <motion.h2 
              className="stage-text gradient-text text-stroke"
              animate={{
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.5
              }}
            >
              {item.fade && (
                <>
                  <span className="keep-text">{item.text}</span>
                  <motion.span
                    className="fade-text"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 2, delay: 1 }}
                  >
                    {item.fade}
                  </motion.span>
                </>
              )}
              {!item.fade && item.text}
            </motion.h2>
            
            {item.subtitle && (
              <motion.p
                className="stage-subtitle"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: item.delay + 0.5 }}
              >
                {item.subtitle}
              </motion.p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
