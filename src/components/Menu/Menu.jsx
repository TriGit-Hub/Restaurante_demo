import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import './Menu.css'

const categories = [
  { id: 'tacos', label: 'Tacos', emoji: '🌮' },
  { id: 'burritos', label: 'Burritos', emoji: '🌯' },
  { id: 'bebidas', label: 'Bebidas', emoji: '🍹' },
  { id: 'postres', label: 'Postres', emoji: '🍮' },
]

const menuData = {
  tacos: [
    {
      id: 1,
      name: 'Tacos de Birria',
      desc: 'Carne de res marinada en chile guajillo, servidos con consomé para dipear',
      price: 8.5,
      emoji: '🌮',
      tag: 'Popular',
      gradient: 'linear-gradient(135deg, #7B3F00, #C67C2A)',
    },
    {
      id: 2,
      name: 'Tacos al Pastor',
      desc: 'Cerdo adobado cocinado en trompo con piña fresca, cilantro y cebolla',
      price: 7.0,
      emoji: '🌮',
      gradient: 'linear-gradient(135deg, #9B1C1C, #D97706)',
    },
    {
      id: 3,
      name: 'Tacos de Barbacoa',
      desc: 'Carne cocida lentamente en hojas de maguey con hierbas aromáticas',
      price: 8.0,
      emoji: '🌮',
      gradient: 'linear-gradient(135deg, #44403C, #78716C)',
    },
  ],
  burritos: [
    {
      id: 4,
      name: 'Burrito California',
      desc: 'Arroz, frijoles refritos, guacamole, queso y pollo asado a la parrilla',
      price: 12.0,
      emoji: '🌯',
      tag: 'Nuevo',
      gradient: 'linear-gradient(135deg, #14532D, #2D5A41)',
    },
    {
      id: 5,
      name: 'Burrito Carnitas',
      desc: 'Cerdo confitado al estilo Michoacán con pico de gallo y crema agria',
      price: 11.5,
      emoji: '🌯',
      gradient: 'linear-gradient(135deg, #7C2D12, #B45309)',
    },
    {
      id: 6,
      name: 'Burrito Vegano',
      desc: 'Verduras asadas, frijoles negros, aguacate y salsa verde tomatillo',
      price: 10.0,
      emoji: '🌯',
      gradient: 'linear-gradient(135deg, #1A3A2D, #4A9B6F)',
    },
  ],
  bebidas: [
    {
      id: 7,
      name: 'Agua de Jamaica',
      desc: 'Flor de jamaica con un toque de limón y miel de agave',
      price: 4.0,
      emoji: '🫧',
      gradient: 'linear-gradient(135deg, #86198F, #C026D3)',
    },
    {
      id: 8,
      name: 'Michelada Artesanal',
      desc: 'Cerveza artesanal con clamato, jugo de limón y especias selectas',
      price: 7.0,
      emoji: '🍺',
      gradient: 'linear-gradient(135deg, #78350F, #D97706)',
    },
    {
      id: 9,
      name: 'Margarita Clásica',
      desc: 'Tequila reposado, triple sec, jugo de limón fresco y sal de gusano',
      price: 9.0,
      emoji: '🍹',
      tag: 'Popular',
      gradient: 'linear-gradient(135deg, #0C4A6E, #0369A1)',
    },
  ],
  postres: [
    {
      id: 10,
      name: 'Churros Artesanales',
      desc: 'Masa frita crujiente con canela y azúcar, con chocolate caliente',
      price: 5.5,
      emoji: '🍩',
      gradient: 'linear-gradient(135deg, #78350F, #92400E)',
    },
    {
      id: 11,
      name: 'Flan Napolitano',
      desc: 'Receta de la abuela con caramelo oscuro y crema de coco',
      price: 6.0,
      emoji: '🍮',
      tag: 'Firma',
      gradient: 'linear-gradient(135deg, #B45309, #D97706)',
    },
    {
      id: 12,
      name: 'Tres Leches',
      desc: 'Bizcocho bañado en tres tipos de leche con crema batida y canela',
      price: 6.5,
      emoji: '🍰',
      gradient: 'linear-gradient(135deg, #7C3AED, #A855F7)',
    },
  ],
}

function MenuCard({ item, index }) {
  return (
    <motion.article
      className="menu-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <div className="card-image" style={{ background: item.gradient }}>
        <span className="card-emoji" role="img" aria-label={item.name}>
          {item.emoji}
        </span>
        {item.tag && <span className="card-badge">{item.tag}</span>}
      </div>
      <div className="card-body">
        <h3 className="card-name">{item.name}</h3>
        <p className="card-desc">{item.desc}</p>
        <div className="card-footer">
          <span className="card-price">${item.price.toFixed(2)}</span>
          <button className="card-add" aria-label={`Agregar ${item.name}`}>+</button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Menu() {
  const [active, setActive] = useState('tacos')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="menu section" id="menu" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">🍽️ Nuestro Menú</span>
          <h2 className="section-title">Platillos que<br />enamoran</h2>
          <p className="section-subtitle">
            Ingredientes frescos, recetas de familia y sazón que no se improvisa.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          className="menu-tabs"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          role="tablist"
        >
          {categories.map(cat => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active === cat.id}
              className={`tab-btn ${active === cat.id ? 'tab-active' : ''}`}
              onClick={() => setActive(cat.id)}
            >
              {active === cat.id && (
                <motion.span
                  className="tab-bg"
                  layoutId="tab-indicator"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="tab-emoji">{cat.emoji}</span>
              <span className="tab-label">{cat.label}</span>
            </button>
          ))}
        </motion.div>

        {/* ── Fix: animate the whole grid as one unit, not individual cards ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="menu-grid"
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {menuData[active].map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
