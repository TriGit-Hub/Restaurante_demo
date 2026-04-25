import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './Hero.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

export default function Hero() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section className="hero" ref={heroRef} id="inicio">
      {/* Parallax background */}
      <motion.div className="hero-bg" style={{ y: bgY }}>
        <div className="hero-bg-gradient" />
        <div className="hero-bg-noise" />
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <div className="hero-orb orb-3" />
      </motion.div>

      {/* Floating food elements */}
      <div className="hero-floats" aria-hidden="true">
        {['🌮', '🌶️', '🥑', '🌯', '🍹', '🫔'].map((emoji, i) => (
          <motion.span
            key={i}
            className={`float-emoji float-${i + 1}`}
            animate={{
              y: [0, -18, 0],
              rotate: [0, i % 2 === 0 ? 8 : -8, 0],
            }}
            transition={{
              duration: 3 + i * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Content */}
      <motion.div className="hero-content container" style={{ opacity }}>
        <motion.span
          className="hero-tag"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
        >
          ✦ Cocina Mexicana Auténtica
        </motion.span>

        <motion.h1
          className="hero-title"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.25}
        >
          Sabores que
          <br />
          <span className="hero-title-accent">cuentan historias</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
        >
          Recetas tradicionales transmitidas por generaciones, elaboradas con ingredientes
          frescos seleccionados cada mañana.
        </motion.p>

        <motion.div
          className="hero-ctas"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.55}
        >
          <a href="#menu" className="btn-primary">
            Ver Menú
          </a>
          <a href="#sucursales" className="btn-ghost">
            Reservar Mesa →
          </a>
        </motion.div>

        <motion.div
          className="hero-stats"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.7}
        >
          {[
            { num: '12+', label: 'Años de tradición' },
            { num: '3', label: 'Sucursales' },
            { num: '4.9★', label: 'Calificación' },
          ].map(stat => (
            <div key={stat.label} className="hero-stat">
              <strong>{stat.num}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ opacity }}
      >
        <div className="scroll-dot" />
      </motion.div>
    </section>
  )
}
