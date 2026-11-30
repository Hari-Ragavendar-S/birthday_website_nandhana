import { motion } from 'framer-motion'
import { useRef } from 'react'
import './TimelineSection.css'

export default function TimelineSection() {
  const sectionRef = useRef(null)

  return (
    <section className="timeline-section" ref={sectionRef}>
      <div className="timeline-container">
        {/* Header */}
        <motion.div
          className="timeline-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="timeline-main-title">Our Journey</h2>
        </motion.div>

        {/* Timeline */}
        <div className="timeline-wrapper">
          {/* Photo */}
          <motion.div
            className="timeline-image-container"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src="/timeline.jpeg" alt="Our Timeline" className="timeline-image" />
          </motion.div>

          {/* Vertical line */}
          <div className="timeline-line"></div>

          {/* Two text lines */}
          <div className="timeline-text-container">
            <motion.p
              className="timeline-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Our Journey Started from School Days
            </motion.p>

            <motion.p
              className="timeline-text"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              I want this to continue forever
            </motion.p>
          </div>
        </div>

        {/* Bottom message */}
        <motion.div
          className="timeline-footer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="timeline-forever">Forever & Always</p>
          <p className="timeline-signature">- Hana</p>
        </motion.div>
      </div>
    </section>
  )
}
