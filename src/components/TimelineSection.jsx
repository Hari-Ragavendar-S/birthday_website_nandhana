import { motion } from 'framer-motion'
import { useRef } from 'react'
import './TimelineSection.css'

export default function TimelineSection() {
  const sectionRef = useRef(null)

  return (
    <section className="timeline-section" ref={sectionRef}>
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

      {/* Timeline Container */}
      <div className="timeline-container">
        {/* Vertical Center Line */}
        <div className="timeline-vertical-line"></div>

        {/* Timeline Item 1 - Photo LEFT, "Our Journey..." RIGHT */}
        <motion.div
          className="timeline-item timeline-reverse"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="timeline-photo-side">
            <img src="/timeline.jpeg" alt="Timeline 1" className="timeline-photo" loading="lazy" />
          </div>
          <div className="timeline-dot"></div>
          <div className="timeline-text-side">
            <p className="timeline-journey-text">Our Journey Started from School Days</p>
          </div>
        </motion.div>

        {/* Timeline Item 2 - Text LEFT, Photo RIGHT */}
        <motion.div
          className="timeline-item"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="timeline-text-side">
            <p className="timeline-description">
              Every phase of life I'm with my Nandhana
            </p>
          </div>
          <div className="timeline-dot"></div>
          <div className="timeline-photo-side">
            <img src="/timeline2.jpeg" alt="Timeline 2" className="timeline-photo" loading="lazy" />
          </div>
        </motion.div>

        {/* Timeline Item 3 - Photo LEFT, Journey Text RIGHT */}
        <motion.div
          className="timeline-item timeline-reverse"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="timeline-photo-side">
            <img src="/timeline3.jpeg" alt="Timeline 3" className="timeline-photo" loading="lazy" />
          </div>
          <div className="timeline-dot"></div>
          <div className="timeline-text-side">
            <p className="timeline-journey-text">I want this to continue forever</p>
          </div>
        </motion.div>
      </div>

      {/* Forever & Always - Centered Below Timeline */}
      <motion.div
        className="timeline-forever-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p className="timeline-forever">Forever & Always</p>
        <p className="timeline-signature">- Hana</p>
      </motion.div>
    </section>
  )
}
