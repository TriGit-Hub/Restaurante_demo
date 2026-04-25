import { useState, useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Menu from './components/Menu/Menu'
import Sucursales from './components/Sucursales/Sucursales'
import Promociones from './components/Promociones/Promociones'
import Resenas from './components/Resenas/Resenas'
import Footer from './components/Footer/Footer'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>
        <Hero />
        <Menu />
        <Sucursales />
        <Promociones />
        <Resenas />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
