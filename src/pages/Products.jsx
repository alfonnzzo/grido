import { useState } from 'react';
import { Reveal } from '../Reveal';

const PRODUCT_DATA = [
  { id: 1, cat: 'helados', title: 'Pote 1 Kilo', desc: 'Elegí hasta 4 sabores de tus helados favoritos.', price: '$4.500', bg: 'bg-1', badge: 'Más vendido' },
  { id: 2, cat: 'tortas', title: 'Torta Helada Oreo', desc: 'Base de galletas, helado de crema y dulce de leche.', price: '$9.200', bg: 'bg-2' },
  { id: 3, cat: 'postres', title: 'Bombón Escocés', desc: 'Pack x 6 unidades de exquisito bombón relleno.', price: '$3.800', bg: 'bg-3' },
  { id: 4, cat: 'helados', title: 'Pote 3 Kilos', desc: 'Ideal para compartir en familia. Hasta 4 sabores.', price: '$12.000', bg: 'bg-4', badge: 'Ahorro' },
  { id: 5, cat: 'tortas', title: 'Almendrado', desc: 'Clásico postre de crema americana con almendras.', price: '$7.500', bg: 'bg-5' },
  { id: 6, cat: 'postres', title: 'Palitos Bombón', desc: 'Caja x 8 palitos de crema bañados en chocolate.', price: '$4.100', bg: 'bg-6' },
];

export function Products() {
  const [filter, setFilter] = useState('all');

  const displayedProducts = filter === 'all' 
    ? PRODUCT_DATA 
    : PRODUCT_DATA.filter(p => p.cat === filter);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Nuestros Productos</h1>
          <p>Descubrí todo lo que tenemos para ofrecerte. Desde los clásicos potes de helado hasta las tortas de elaboración propia.</p>
          <div className="bg-icon">🍦</div>
        </div>
      </section>
      
      <section>
        <div className="container">
          <div className="filter-bar">
            <button className={`tab-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Todos</button>
            <button className={`tab-btn ${filter === 'helados' ? 'active' : ''}`} onClick={() => setFilter('helados')}>Helados a granel</button>
            <button className={`tab-btn ${filter === 'tortas' ? 'active' : ''}`} onClick={() => setFilter('tortas')}>Tortas Heladas</button>
            <button className={`tab-btn ${filter === 'postres' ? 'active' : ''}`} onClick={() => setFilter('postres')}>Postres</button>
          </div>

          <div className="card-grid">
            {displayedProducts.map((prod, idx) => (
              <Reveal key={prod.id} delay={idx * 60} className="card">
                <div className={`card-thumb ${prod.bg}`}>
                  {prod.badge && <span className="card-badge">{prod.badge}</span>}
                  <span style={{ fontSize: '4rem' }}>🍨</span>
                </div>
                <div className="card-body">
                  <span className="card-tag">{prod.cat}</span>
                  <h3 className="card-title">{prod.title}</h3>
                  <p className="card-desc">{prod.desc}</p>
                  <div className="card-footer">
                    <span className="card-price">{prod.price}</span>
                    <button className="btn btn-navy" style={{ padding: '0.4rem 1rem' }}>Comprar</button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}