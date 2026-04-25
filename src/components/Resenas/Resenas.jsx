import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Resenas.css'

/* ── QR code generator ──────────────────────────────────
   Generates a 21×21 matrix with valid finder patterns +
   XOR-shift pseudo-random data modules.
   Replace with a real QR pointing to the Google Business URL.
──────────────────────────────────────────────────────── */
function buildQRModules() {
  const N = 21
  const g = Array.from({ length: N }, () => Array(N).fill(0))

  const setFinder = (r0, c0) => {
    for (let dr = 0; dr < 7; dr++) {
      for (let dc = 0; dc < 7; dc++) {
        const outer = dr === 0 || dr === 6 || dc === 0 || dc === 6
        const inner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4
        g[r0 + dr][c0 + dc] = outer || inner ? 1 : 0
      }
    }
  }

  setFinder(0, 0)   // top-left
  setFinder(0, 14)  // top-right
  setFinder(14, 0)  // bottom-left

  // Timing strips
  for (let i = 8; i <= 12; i++) {
    g[6][i] = i % 2 === 0 ? 1 : 0
    g[i][6] = i % 2 === 0 ? 1 : 0
  }

  // Data area — deterministic XOR-shift (seed = 0xABCDEF01)
  let s = 0xabcdef01 | 0
  const next = () => { s ^= s << 13; s ^= s >> 17; s ^= s << 5; return (s >>> 0) % 100 }

  const reserved = (r, c) =>
    (r <= 8 && c <= 8) || (r <= 8 && c >= 13) || (r >= 13 && c <= 8) ||
    r === 6 || c === 6

  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++)
      if (!reserved(r, c)) g[r][c] = next() > 45 ? 1 : 0

  return g
}

const QR_MODULES = buildQRModules()
const CELL = 9
const PAD = 12
const QR_SIZE = 21 * CELL + PAD * 2

function QrCode() {
  return (
    <svg
      width={QR_SIZE}
      height={QR_SIZE}
      viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
      aria-label="Código QR para dejar reseña en Google"
      className="qr-svg"
    >
      <rect width={QR_SIZE} height={QR_SIZE} fill="#fff" rx="8" />
      {QR_MODULES.flatMap((row, r) =>
        row.map((cell, c) =>
          cell === 1 ? (
            <rect
              key={`${r}-${c}`}
              x={PAD + c * CELL}
              y={PAD + r * CELL}
              width={CELL - 1}
              height={CELL - 1}
              fill="#0D1F14"
              rx="1.5"
            />
          ) : null
        )
      )}
      {/* Center brand mark */}
      <rect
        x={QR_SIZE / 2 - 18}
        y={QR_SIZE / 2 - 18}
        width={36}
        height={36}
        fill="#fff"
      />
      <rect
        x={QR_SIZE / 2 - 15}
        y={QR_SIZE / 2 - 15}
        width={30}
        height={30}
        fill="#0D1F14"
        rx="6"
      />
      <text
        x={QR_SIZE / 2}
        y={QR_SIZE / 2 + 7}
        textAnchor="middle"
        fontSize="16"
        fill="#fff"
      >
        🌿
      </text>
    </svg>
  )
}

/* ── Star rating ──────────────────────────────────────── */
function Stars({ rating, size = 16 }) {
  return (
    <span className="stars" aria-label={`${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill={i <= rating ? '#F59E0B' : 'rgba(255,255,255,0.15)'}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  )
}

/* ── Data ─────────────────────────────────────────────── */
const reviews = [
  {
    id: 1,
    name: 'María García',
    initials: 'MG',
    date: 'Hace 1 semana',
    rating: 5,
    text: '¡Excelente lugar! Los tacos de birria son los mejores que he probado en El Salvador. El ambiente es muy acogedor y el servicio fue impecable. Totalmente recomendado.',
    color: '#C53030',
  },
  {
    id: 2,
    name: 'Carlos Martínez',
    initials: 'CM',
    date: 'Hace 2 semanas',
    rating: 5,
    text: 'Fui con mi familia un domingo y quedamos encantados. Las porciones son generosas y los precios muy razonables. La margarita clásica es una delicia.',
    color: '#0369A1',
  },
  {
    id: 3,
    name: 'Ana Rodríguez',
    initials: 'AR',
    date: 'Hace 3 semanas',
    rating: 5,
    text: 'El flan napolitano es de otro nivel. Ya vine 3 veces y nunca me ha decepcionado. El equipo es muy amable y siempre dispuestos a ayudar.',
    color: '#2D5A41',
  },
  {
    id: 4,
    name: 'Roberto Silva',
    initials: 'RS',
    date: 'Hace 1 mes',
    rating: 5,
    text: 'Muy buen restaurante con sabores auténticos. Los churros con chocolate son perfectos para terminar la comida. Lugar limpio y bien decorado.',
    color: '#7C3AED',
  },
]

export default function Resenas() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="resenas section" id="resenas" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">⭐ Reseñas</span>
          <h2 className="section-title">Lo que dicen<br />nuestros clientes</h2>
          <p className="section-subtitle">
            Tu opinión nos ayuda a mejorar y permite que más personas nos encuentren en Google.
          </p>
        </motion.div>

        {/* Top: rating card + QR card */}
        <div className="resenas-top">

          {/* Google rating summary */}
          <motion.div
            className="rating-card"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="rating-google-badge">
              <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.3 9 3.4l6.7-6.7C35.7 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6c1.8-5.4 6.9-9.8 13.6-9.8z"/>
                <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.5 2.8-2.1 5.1-4.4 6.7l7 5.4C43.5 36.7 46.5 31 46.5 24.5z"/>
                <path fill="#FBBC05" d="M10.4 28.6A14.7 14.7 0 019.5 24c0-1.6.3-3.1.8-4.6l-7.8-6A23.9 23.9 0 000 24c0 3.8.9 7.4 2.6 10.6l7.8-6z"/>
                <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7-5.4c-2 1.4-4.6 2.2-8.2 2.2-6.6 0-12.2-4.5-14.2-10.5l-7.8 6C6.5 42.6 14.6 48 24 48z"/>
              </svg>
              <span>Google</span>
            </div>

            <div className="rating-score-wrap">
              <span className="rating-number">4.9</span>
              <div className="rating-details">
                <Stars rating={5} size={22} />
                <span className="rating-count">386 reseñas verificadas</span>
              </div>
            </div>

            <div className="rating-bars">
              {[
                { stars: 5, pct: 88 },
                { stars: 4, pct: 9 },
                { stars: 3, pct: 2 },
                { stars: 2, pct: 1 },
                { stars: 1, pct: 0 },
              ].map(row => (
                <div key={row.stars} className="rating-bar-row">
                  <span className="bar-label">{row.stars}★</span>
                  <div className="bar-track">
                    <motion.div
                      className="bar-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${row.pct}%` } : {}}
                      transition={{ duration: 0.8, delay: 0.4 + (5 - row.stars) * 0.06 }}
                    />
                  </div>
                  <span className="bar-pct">{row.pct}%</span>
                </div>
              ))}
            </div>

            <p className="rating-seo-note">
              💡 Las reseñas en Google mejoran tu posicionamiento en búsquedas locales y atraen más clientes orgánicamente.
            </p>
          </motion.div>

          {/* QR code */}
          <motion.div
            className="qr-card"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="qr-header">
              <span className="qr-icon-wrap">📱</span>
              <div>
                <strong>Califica en Google</strong>
                <span>Escanea con tu celular</span>
              </div>
            </div>

            <div className="qr-code-wrap">
              <QrCode />
              <motion.div
                className="qr-scan-hint"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="scan-corner tl" /><div className="scan-corner tr" />
                <div className="scan-corner bl" /><div className="scan-corner br" />
              </motion.div>
            </div>

            <div className="qr-steps">
              {[
                { n: '1', text: 'Abre la cámara de tu celular' },
                { n: '2', text: 'Apunta al código QR' },
                { n: '3', text: 'Deja tu reseña en Google' },
              ].map(step => (
                <div key={step.n} className="qr-step">
                  <span className="step-num">{step.n}</span>
                  <span>{step.text}</span>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="btn-google-review"
              target="_blank"
              rel="noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.3 9 3.4l6.7-6.7C35.7 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6c1.8-5.4 6.9-9.8 13.6-9.8z"/>
                <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.5 2.8-2.1 5.1-4.4 6.7l7 5.4C43.5 36.7 46.5 31 46.5 24.5z"/>
                <path fill="#FBBC05" d="M10.4 28.6A14.7 14.7 0 019.5 24c0-1.6.3-3.1.8-4.6l-7.8-6A23.9 23.9 0 000 24c0 3.8.9 7.4 2.6 10.6l7.8-6z"/>
                <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7-5.4c-2 1.4-4.6 2.2-8.2 2.2-6.6 0-12.2-4.5-14.2-10.5l-7.8 6C6.5 42.6 14.6 48 24 48z"/>
              </svg>
              Dejar mi reseña en Google
            </a>
          </motion.div>
        </div>

        {/* Testimonials grid */}
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <motion.article
              key={r.id}
              className="review-card"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="review-header">
                <div className="review-avatar" style={{ background: r.color }}>
                  {r.initials}
                </div>
                <div className="review-meta">
                  <strong>{r.name}</strong>
                  <span>{r.date}</span>
                </div>
                <svg className="review-google-icon" width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.3 9 3.4l6.7-6.7C35.7 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6c1.8-5.4 6.9-9.8 13.6-9.8z"/>
                  <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.5 2.8-2.1 5.1-4.4 6.7l7 5.4C43.5 36.7 46.5 31 46.5 24.5z"/>
                  <path fill="#FBBC05" d="M10.4 28.6A14.7 14.7 0 019.5 24c0-1.6.3-3.1.8-4.6l-7.8-6A23.9 23.9 0 000 24c0 3.8.9 7.4 2.6 10.6l7.8-6z"/>
                  <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7-5.4c-2 1.4-4.6 2.2-8.2 2.2-6.6 0-12.2-4.5-14.2-10.5l-7.8 6C6.5 42.6 14.6 48 24 48z"/>
                </svg>
              </div>
              <Stars rating={r.rating} size={14} />
              <p className="review-text">"{r.text}"</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
