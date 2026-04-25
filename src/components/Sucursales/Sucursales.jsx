import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Sucursales.css'

const sucursales = [
  {
    id: 1,
    name: 'Mezquite Metrocentro',
    address: 'C.C. Metrocentro, Nivel 3 Local 318, Blvd. de los Héroes',
    city: 'San Salvador, El Salvador',
    phone: '+503 2222 3456',
    hours: 'Lun–Dom 11:00–22:00',
    emoji: '🏙️',
    mapSrc:
      'https://www.openstreetmap.org/export/embed.html?bbox=-89.2392%2C13.6883%2C-89.2192%2C13.7083&layer=mapnik',
  },
  {
    id: 2,
    name: 'Mezquite Merliot',
    address: 'Plaza Merliot, Blvd. Merliot Local 12, Antiguo Cuscatlán',
    city: 'La Libertad, El Salvador',
    phone: '+503 2245 6789',
    hours: 'Lun–Dom 12:00–22:30',
    emoji: '✨',
    mapSrc:
      'https://www.openstreetmap.org/export/embed.html?bbox=-89.2684%2C13.6642%2C-89.2384%2C13.6942&layer=mapnik',
  },
  {
    id: 3,
    name: 'Mezquite Santa Ana',
    address: 'Av. Independencia Poniente 2, Centro Histórico',
    city: 'Santa Ana, El Salvador',
    phone: '+503 2441 0011',
    hours: 'Mar–Dom 11:30–22:00',
    emoji: '🌋',
    mapSrc:
      'https://www.openstreetmap.org/export/embed.html?bbox=-89.5761%2C13.9819%2C-89.5361%2C14.0219&layer=mapnik',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

export default function Sucursales() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)

  return (
    <section className="sucursales section" id="sucursales" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">📍 Encuéntranos</span>
          <h2 className="section-title">Tres lugares,<br />un mismo sabor</h2>
          <p className="section-subtitle">
            Visítanos en cualquiera de nuestras sucursales en El Salvador y vive la
            experiencia Mezquite.
          </p>
        </motion.div>

        <div className="suc-layout">
          <div className="suc-list">
            {sucursales.map((s, i) => (
              <motion.button
                key={s.id}
                className={`suc-card ${active === i ? 'suc-active' : ''}`}
                onClick={() => setActive(i)}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                custom={i}
                whileHover={{ x: 4 }}
              >
                <span className="suc-icon">{s.emoji}</span>
                <div className="suc-info">
                  <h3 className="suc-name">{s.name}</h3>
                  <p className="suc-address">{s.address}</p>
                  <p className="suc-city">{s.city}</p>
                  <div className="suc-meta">
                    <span className="suc-detail">
                      <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {s.phone}
                    </span>
                    <span className="suc-detail">
                      <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {s.hours}
                    </span>
                  </div>
                </div>
                <div className="suc-arrow">→</div>
              </motion.button>
            ))}
          </div>

          <motion.div
            className="suc-map"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="map-header">
              <span className="map-dot" />
              <span className="map-label">{sucursales[active].name}</span>
            </div>
            <div className="map-frame-wrap">
              <motion.iframe
                key={active}
                className="map-frame"
                src={sucursales[active].mapSrc}
                title={`Mapa de ${sucursales[active].name}`}
                loading="lazy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />
              <div className="map-overlay-badge">
                <span>{sucursales[active].emoji}</span>
                <strong>{sucursales[active].name}</strong>
                <small>{sucursales[active].city}</small>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
