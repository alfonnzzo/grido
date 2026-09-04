import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../Reveal';
import { useCountdown } from '../useCountdown';
import { proximoMartes } from '../proximoMartes';

// Subcomponente para la gestión del temporizador promocional
function PromoTimer({ targetDate }) {
  const { days, hours, mins, secs, expired } = useCountdown(targetDate);
  
  if (expired) {
    return <span style={{ fontSize: '1rem', fontWeight: 700 }}>¡Oferta finalizada!</span>;
  }
  
  const pad = (num) => String(num).padStart(2, '0');

  return (
    <div className="countdown" aria-label="Tiempo restante de la oferta">
      <div className="cd-unit"><span className="cd-num">{pad(days)}</span><span className="cd-label">días</span></div>
      <div className="cd-unit"><span className="cd-num">{pad(hours)}</span><span className="cd-label">horas</span></div>
      <div className="cd-unit"><span className="cd-num">{pad(mins)}</span><span className="cd-label">mins</span></div>
      <div className="cd-unit"><span className="cd-num">{pad(secs)}</span><span className="cd-label">segs</span></div>
    </div>
  );
}

export function Home() {
  // ponytail: se calcula al montar. Si la pestana queda abierta cruzando el
  // martes, el contador se renueva al recargar. Alcanza para una landing.
  const promoHasta = useMemo(() => proximoMartes(), []);

  return (
    <>
      <section className="hero" aria-label="Sección principal">
        <div className="container">
          <div className="hero-inner">
            
            <div className="hero-text">
              <span className="hero-tag">🇦🇷 Desde el año 2000</span>
              <h1>El sabor que más<br/>te gusta, al precio<br/>que más <em>te conviene</em></h1>
              <p className="hero-desc">
                Más de 1700 sucursales en Argentina y Latinoamérica te traen
                helados familiares, copas y postres irresistibles. La heladería
                del barrio que siempre está cerca.
              </p>
              <div className="hero-actions">
                <Link to="/productos" className="btn btn-primary">Ver productos</Link>
                <Link to="/sucursales" className="btn btn-ghost">📍 Sucursales</Link>
              </div>
              <div className="hero-stats">
                <div>
                  <div className="stat-num">+1700</div>
                  <div className="stat-label">Sucursales</div>
                </div>
                <div>
                  <div className="stat-num">25+</div>
                  <div className="stat-label">Años de historia</div>
                </div>
                <div>
                  <div className="stat-num">50+</div>
                  <div className="stat-label">Sabores</div>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <svg className="hero-svg" viewBox="0 0 240 370" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="g-straw" cx="38%" cy="32%" r="60%">
                    <stop offset="0%" stopColor="#FFE8F0"/>
                    <stop offset="100%" stopColor="#FF6B95" stopOpacity="0.4"/>
                  </radialGradient>
                  <radialGradient id="g-van" cx="38%" cy="32%" r="60%">
                    <stop offset="0%" stopColor="#FFFDE0"/>
                    <stop offset="100%" stopColor="#E8C840" stopOpacity="0.35"/>
                  </radialGradient>
                  <radialGradient id="g-choc" cx="38%" cy="32%" r="60%">
                    <stop offset="0%" stopColor="#E8C09A"/>
                    <stop offset="100%" stopColor="#7A3A14" stopOpacity="0.4"/>
                  </radialGradient>
                  <radialGradient id="g-cherry" cx="32%" cy="28%" r="65%">
                    <stop offset="0%" stopColor="#FF7070"/>
                    <stop offset="100%" stopColor="#B80020"/>
                  </radialGradient>
                </defs>

                <polygon points="120,355 56,220 184,220" fill="#E8A84A"/>
                <line x1="72" y1="222" x2="120" y2="355" stroke="#B87820" strokeWidth="1.5" opacity="0.45"/>
                <line x1="96" y1="220" x2="123" y2="355" stroke="#B87820" strokeWidth="1.5" opacity="0.45"/>
                <line x1="120" y1="220" x2="126" y2="355" stroke="#B87820" strokeWidth="1.5" opacity="0.45"/>
                <line x1="144" y1="220" x2="120" y2="355" stroke="#B87820" strokeWidth="1.5" opacity="0.45"/>
                <line x1="168" y1="222" x2="115" y2="355" stroke="#B87820" strokeWidth="1.5" opacity="0.45"/>
                <path d="M 65 240 Q 120 228 175 240" stroke="#B87820" strokeWidth="1.5" fill="none" opacity="0.45"/>
                <path d="M 75 262 Q 120 248 165 262" stroke="#B87820" strokeWidth="1.5" fill="none" opacity="0.45"/>
                <path d="M 87 287 Q 120 272 153 287" stroke="#B87820" strokeWidth="1.5" fill="none" opacity="0.45"/>
                <path d="M 100 314 Q 120 300 140 314" stroke="#B87820" strokeWidth="1.5" fill="none" opacity="0.45"/>

                <circle cx="120" cy="180" r="58" fill="#FFB3C6"/>
                <circle cx="120" cy="180" r="58" fill="url(#g-straw)"/>
                <circle cx="120" cy="122" r="52" fill="#FFF9D0"/>
                <circle cx="120" cy="122" r="52" fill="url(#g-van)"/>
                <circle cx="120" cy="70" r="46" fill="#C87A3A"/>
                <circle cx="120" cy="70" r="46" fill="url(#g-choc)"/>

                <path d="M 152 130 Q 162 150 157 168" stroke="#FFE840" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.8"/>

                <circle cx="120" cy="26" r="14" fill="url(#g-cherry)"/>
                <circle cx="120" cy="26" r="14" fill="url(#g-cherry)"/>
                <path d="M 120 14 Q 130 4 140 10" stroke="#2A8A2A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <circle cx="140" cy="10" r="4" fill="#2A8A2A"/>

                <circle cx="100" cy="60" r="8" fill="white" opacity="0.35"/>
                <circle cx="100" cy="115" r="7" fill="white" opacity="0.3"/>
                <circle cx="105" cy="168" r="9" fill="white" opacity="0.25"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Promoción de verano" style={{ paddingTop: 0 }}>
        <div className="container">
          <article className="promo-banner" itemScope itemType="https://schema.org/Offer">
            <div>
              <span className="promo-badge">⏰ Oferta de temporada</span>
              <h2 className="promo-title" itemProp="name">
                Helados Familiares<br/>2x1 todos los martes
              </h2>
              <p className="promo-desc" itemProp="description">
                Llevá 2 helados familiares y pagá solo 1. Válido en todas las sucursales.
              </p>
              <PromoTimer targetDate={promoHasta} />
            </div>
            <Link to="/promociones" className="btn btn-white">Ver todas las promos →</Link>
          </article>
        </div>
      </section>

      <section className="bg-ice" aria-label="Características de Grido">
        <div className="container">
          <span className="section-eyebrow">Por qué elegir Grido</span>
          <h2 className="section-title">Calidad, variedad<br/>y el mejor precio</h2>
          <p className="section-sub">
            Desde el año 2000 llevamos alegría y frescura a millones de familias
            argentinas con productos de primera calidad.
          </p>
          <div className="features-grid">
            <Reveal className="feature">
              <span className="feature-icon">💰</span>
              <h3 className="feature-title">Precio accesible</h3>
              <p className="feature-desc">
                Los precios más competitivos del mercado sin resignar calidad.
                Helados para toda la familia, sin que el bolsillo sufra.
              </p>
            </Reveal>
            <Reveal delay={100} className="feature">
              <span className="feature-icon">🍨</span>
              <h3 className="feature-title">Más de 50 sabores</h3>
              <p className="feature-desc">
                Clásicos de siempre y sabores de temporada. Renovamos nuestra
                carta para que siempre encuentres algo nuevo que descubrir.
              </p>
            </Reveal>
            <Reveal delay={200} className="feature">
              <span className="feature-icon">📍</span>
              <h3 className="feature-title">Siempre cerca tuyo</h3>
              <p className="feature-desc">
                Más de 1700 sucursales en todo el país. Encontrá la heladería
                más cercana con nuestro buscador de sucursales.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Productos destacados">
        <div className="container">
          <span className="section-eyebrow">Lo más pedido</span>
          <h2 className="section-title">Productos estrella</h2>
          <p className="section-sub">
            Nuestros productos más elegidos por los clientes, ahora con
            promociones exclusivas de temporada.
          </p>

          <div className="card-grid">
            <Reveal className="card" data-cat="familiar" itemScope itemType="https://schema.org/Product">
              <div className="card-thumb bg-1">
                <span role="img" aria-label="Helado familiar de frutilla" style={{ fontSize: '4rem' }}>🍓</span>
                <span className="card-badge">⭐ Más vendido</span>
              </div>
              <div className="card-body">
                <p className="card-tag">Familiar</p>
                <h3 className="card-title" itemProp="name">Familiar Frutilla</h3>
                <p className="card-desc" itemProp="description">
                  1 kg de puro sabor a frutilla natural. Ideal para compartir
                  en familia después del almuerzo.
                </p>
                <div className="card-footer">
                  <span className="card-price" itemProp="price"><sub>$</sub> 2.890</span>
                  <Link to="/productos" className="btn btn-blue" style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}>
                    Ver más
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100} className="card" data-cat="copa" itemScope itemType="https://schema.org/Product">
              <div className="card-thumb bg-4">
                <span role="img" aria-label="Copa mixta de helado" style={{ fontSize: '4rem' }}>🍧</span>
              </div>
              <div className="card-body">
                <p className="card-tag">Copa</p>
                <h3 className="card-title" itemProp="name">Copa Mixta</h3>
                <p className="card-desc" itemProp="description">
                  3 bochas a elección con toppings de granola, salsa de
                  chocolate y crema chantilly.
                </p>
                <div className="card-footer">
                  <span className="card-price" itemProp="price"><sub>$</sub> 1.450</span>
                  <Link to="/productos" className="btn btn-blue" style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}>
                    Ver más
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200} className="card" data-cat="familiar" itemScope itemType="https://schema.org/Product">
              <div className="card-thumb bg-2">
                <span role="img" aria-label="Helado familiar de dulce de leche" style={{ fontSize: '4rem' }}>🍮</span>
                <span className="card-badge">🔥 Promo</span>
              </div>
              <div className="card-body">
                <p className="card-tag">Familiar</p>
                <h3 className="card-title" itemProp="name">Familiar Dulce de Leche</h3>
                <p className="card-desc" itemProp="description">
                  El sabor preferido de los argentinos en 1 kg. Cremoso,
                  intenso y con trocitos de alfajor.
                </p>
                <div className="card-footer">
                  <span className="card-price" itemProp="price"><sub>$</sub> 2.890</span>
                  <Link to="/productos" className="btn btn-blue" style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}>
                    Ver más
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/productos" className="btn btn-outline">Ver todos los productos →</Link>
          </div>
        </div>
      </section>
    </>
  );
}