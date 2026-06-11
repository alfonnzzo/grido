import { Link } from 'react-router-dom';
import { Reveal } from '../Reveal';

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="hero-tag">🍦 Nueva Temporada</span>
            <h1>El sabor de <em>compartir</em> buenos momentos</h1>
            <p className="hero-desc">
              Descubrí nuestra nueva línea de postres helados y disfrutá de los clásicos de siempre con la más alta calidad de elaboración.
            </p>
            <div className="hero-actions">
              <Link to="/productos" className="btn btn-primary">Ver productos</Link>
              <Link to="/sucursales" className="btn btn-ghost">Encontrar sucursal</Link>
            </div>
            
            <div className="hero-stats">
              <div>
                <span className="stat-num">+1900</span>
                <p className="stat-label">Sucursales</p>
              </div>
              <div>
                <span className="stat-num">30</span>
                <p className="stat-label">Sabores</p>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-svg" style={{ fontSize: '10rem', userSelect: 'none' }}>
              🍨
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ice">
        <div className="container">
          <Reveal>
            <span className="section-eyebrow">Beneficios</span>
            <h2 className="section-title">¿Por qué elegirnos?</h2>
            <p className="section-sub">
              Nuestra prioridad es garantizar un producto de excelencia accesible para todo público.
            </p>
          </Reveal>
          
          <div className="features-grid">
            <Reveal delay={100} className="feature">
              <span className="feature-icon">🏅</span>
              <h3 className="feature-title">Calidad Premium</h3>
              <p className="feature-desc">Materia prima seleccionada rigurosamente para brindar la mejor textura y sabor.</p>
            </Reveal>
            
            <Reveal delay={200} className="feature">
              <span className="feature-icon">💰</span>
              <h3 className="feature-title">Precio Accesible</h3>
              <p className="feature-desc">Optimizamos nuestros procesos de producción para ofrecer un valor altamente competitivo.</p>
            </Reveal>
            
            <Reveal delay={300} className="feature">
              <span className="feature-icon">📍</span>
              <h3 className="feature-title">Cobertura Total</h3>
              <p className="feature-desc">Nuestra extensa red de franquicias asegura que siempre tengas una sucursal cerca de tu ubicación.</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}