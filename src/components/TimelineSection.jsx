import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import './TimelineSection.css'

export default function TimelineSection() {
  const sectionRef = useRef(null)
  
  // Track scroll progress within the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  })

  // Image 1: visible from 0 to 0.25, then fades out
  const image1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0])
  const image1Scale = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0.9])

  // Image 2: fades in at 0.25, visible until 0.5, then fades out
  const image2Opacity = useTransform(scrollYProgress, [0.25, 0.35, 0.5, 0.6], [0, 1, 1, 0])
  const image2Scale = useTransform(scrollYProgress, [0.25, 0.35, 0.5, 0.6], [0.9, 1, 1, 0.9])

  // Text below image 2
  const text1Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.55, 0.65], [0, 1, 1, 0])

  // Image 3: fades in at 0.55, stays visible
  const image3Opacity = useTransform(scrollYProgress, [0.55, 0.65], [0, 1])
  const image3Scale = useTransform(scrollYProgress, [0.55, 0.65], [0.9, 1])

  // Final text: appears after image 3
  const finalTextOpacity = useTransform(scrollYProgress, [0.7, 0.8], [0, 1])
  const finalTextY = useTransform(scrollYProgress, [0.7, 0.8], [50, 0])

  return (
    <section className="timeline-section-scroll" ref={sectionRef}>
      {/* Fixed header */}
      <div className="timeline-scroll-header">
        <h2 className="timeline-main-title">Our Journey</h2>
      </div>

      {/* Scrollable content area */}
      <div className="timeline-scroll-container">
        
        {/* Image 1 - No text */}
        <motion.div
          className="timeline-scroll-image"
          style={{ 
            opacity: image1Opacity,
            scale: image1Scale
          }}
        >
          <img src="/timeline.jpeg" alt="Timeline 1" className="timeline-image" loading="lazy" />
        </motion.div>

        {/* Image 2 - With text below */}
        <motion.div
          className="timeline-scroll-image"
          style={{ 
            opacity: image2Opacity,
            scale: image2Scale
          }}
        >
          <img src="/timeline2.jpeg" alt="Timeline 2" className="timeline-image" loading="lazy" />
          <motion.p 
            className="timeline-scroll-text"
            style={{ opacity: text1Opacity }}
          >
            Every phase of life I'm with my Nandhana
          </motion.p>
        </motion.div>

        {/* Image 3 - Final state with journey text */}
        <motion.div
          className="timeline-scroll-image timeline-final"
          style={{ 
            opacity: image3Opacity,
            scale: image3Scale
          }}
        >
          <img src="/timeline3.jpeg" alt="Timeline 3" className="timeline-image" loading="lazy" />
          
          {/* Final journey text */}
          <motion.div 
            className="timeline-final-content"
            style={{ 
              opacity: finalTextOpacity,
              y: finalTextY
            }}
          >
            <div className="timeline-line"></div>
            
            <div className="timeline-text-container">
              <p className="timeline-text">Our Journey Started from School Days</p>
              <p className="timeline-text">I want this to continue forever</p>
            </div>

            <div className="timeline-footer">
              <p className="timeline-forever">Forever & Always</p>
              <p className="timeline-signature">- Hana</p>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <motion.div 
          className="scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ↓
        </motion.div>
      </div>
    </section>
  )
}
