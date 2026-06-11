import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Navbar }     from './components/Navbar'
import { Footer }     from './components/Footer'
import { Home }       from './pages/Home'
import { Products }   from './pages/Products'
import { Promotions } from './pages/Promotions'
import { Branches }   from './pages/Branches'
import { Contact }    from './pages/Contact'

/* Vuelve al top de la página en cada cambio de ruta */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/productos"   element={<Products />} />
          <Route path="/promociones" element={<Promotions />} />
          <Route path="/sucursales"  element={<Branches />} />
          <Route path="/contacto"    element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}