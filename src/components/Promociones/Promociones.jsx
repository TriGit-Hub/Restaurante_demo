import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Promociones.css'

const promos = [
  {
    id: 1,
    titulo: '2×1 en Tacos',
    desc: 'Todos los martes disfruta el doble en tacos de birria y al pastor. ¡El martes sabe mejor!',
    badge: '2×1',
    badgeColor: '#C53030',
    emoji: '🌮',
    bg: 'linear-gradient(135deg, #7B3F00 0%, #9B1C1C 100%)',
    until: 'Todos los martes',
  },
  {
    id: 2,
    titulo: 'Combo Familiar',
    desc: 'Elige 8 tacos, 2 burritos y 4 bebidas. Perfecto para compartir con quienes más quieres.',
    badge: '-20%',
    badgeColor: '#D97706',
    emoji: '👨‍👩‍👧‍👦',
    bg: 'linear-gradient(135deg, #78350F 0%, #B45309 100%)',
    until: 'Tiempo limitado',
  },
  {
    id: 3,
    titulo: 'Margarita Gratis',
    desc: 'Los viernes, pide cualquier plato principal y recibe una margarita clásica de cortesía.',
    badge: 'Nuevo',
    badgeColor: '#0369A1',
    emoji: '🍹',
    bg: 'linear-gradient(135deg, #0C4A6E 0%, #1E40AF 100%)',
    until: 'Solo viernes',
    isNew: true,
  },
  {
    id: 4,
    titulo: 'Happy Hour',
    desc: 'De 4 a 7pm, todas las bebidas a mitad de precio. Porque el mejor momento es siempre contigo.',
    badge: '-50%',
    badgeColor: '#7C3AED',
    emoji: '🍺',
    bg: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)',
    until: 'Lun – Vie  4–7pm',
  },
]

export default function Promociones() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="promociones section" id="promociones" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">🎁 Ofertas Especiales</span>
          <h2 className="section-title">Más sabor,<br />mejor precio</h2>
          <p className="section-subtitle">
            Aprovecha nuestras promociones exclusivas y haz cada visita más especial.
          </p>
        </motion.div>

        <div className="promo-grid">
          {promos.map((promo, i) => (
            <motion.article
              key={promo.id}
              className={`promo-card ${promo.isNew ? 'promo-featured' : ''}`}
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.34, 1.1, 0.64, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="promo-visual" style={{ background: promo.bg }}>
                <span className="promo-emoji" role="img" aria-label={promo.titulo}>
                  {promo.emoji}
                </span>
                <motion.span
                  className="promo-badge"
                  style={{ background: promo.badgeColor }}
                  animate={{ scale: [1, 1.08, 1], rotate: [0, -3, 3, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
                >
                  {promo.badge}
                </motion.span>
              </div>
              <div className="promo-body">
                <div className="promo-until">
                  <span className="promo-clock">🕐</span>
                  {promo.until}
                </div>
                <h3 className="promo-title">{promo.titulo}</h3>
                <p className="promo-desc">{promo.desc}</p>
                <button className="promo-cta">Ver detalles →</button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
