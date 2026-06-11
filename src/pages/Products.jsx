import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../Reveal';

// Matriz de datos para el renderizado dinámico del catálogo
const CATALOG_DATA = [
  { id: 1, cat: 'familiar', tag: 'Familiar 1kg', title: 'Familiar Frutilla', desc: 'Cremoso helado de frutilla con trocitos de fruta real. El clásico que nunca falla.', price: '2.890', rawPrice: '2890', bg: 'bg-1', emoji: '🍓', badge: '⭐ Top ventas' },
  { id: 2, cat: 'familiar', tag: 'Familiar 1kg', title: 'Familiar Dulce de Leche', desc: 'El sabor más argentino en todo su esplendor. Con trocitos crujientes de alfajor.', price: '2.890', rawPrice: '2890', bg: 'bg-2', emoji: '🍮', badge: '🔥 Promo' },
  { id: 3, cat: 'familiar', tag: 'Familiar 1kg', title: 'Familiar Chocolate', desc: 'Intenso sabor a cacao con chips de chocolate belga. Para los amantes del chocolate.', price: '2.890', rawPrice: '2890', bg: 'bg-3', emoji: '🍫' },
  { id: 4, cat: 'copa', tag: 'Copa', title: 'Copa Mixta', desc: '3 bochas a elección con toppings de granola, salsa de chocolate y crema chantilly.', price: '1.450', rawPrice: '1450', bg: 'bg-4', emoji: '🍧' },
  { id: 5, cat: 'copa', tag: 'Vasito', title: 'Vasito Frutilla', desc: 'Tamaño individual perfecto para una merienda fresca. 1 bocha del sabor elegido.', price: '750', rawPrice: '750', bg: 'bg-1', emoji: '🍓' },
  { id: 6, cat: 'copa', tag: 'Copa', title: 'Copa Sundae', desc: 'Vainilla con salsa de caramelo, maní garrapiñado y crema batida. Un clásico reinventado.', price: '1.680', rawPrice: '1680', bg: 'bg-2', emoji: '🍦', badge: 'Nuevo' },
  { id: 7, cat: 'postre', tag: 'Postre', title: 'Torta Helada Familiar', desc: 'Torta de brownie con helado de chocolate y cubierta de ganache. Para celebrar en grande.', price: '4.200', rawPrice: '4200', bg: 'bg-6', emoji: '🎂' },
  { id: 8, cat: 'postre', tag: 'Postre', title: 'Paletas Surtidas x4', desc: 'Pack de 4 paletas heladas: frutilla, limón, durazno y mango. Refrescantes y naturales.', price: '1.980', rawPrice: '1980', bg: 'bg-5', emoji: '🍡' },
  { id: 9, cat: 'especial', tag: 'Especialidad', title: 'Profiterol Helado', desc: 'Profiteroles rellenos con helado de crema y bañados en chocolate belga caliente.', price: '2.100', rawPrice: '2100', bg: 'bg-3', emoji: '🧁', badge: 'Temporada' },
];

export function Products() {
  const [filter, setFilter] = useState('all');

  const displayedProducts = filter === 'all' 
    ? CATALOG_DATA 
    : CATALOG_DATA.filter(p => p.cat === filter);

  return (
    <>
      <section className="page-hero" aria-label="Encabezado de productos">
        <span className="bg-icon" aria-hidden="true">🍦</span>
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', fontSize: '0.8rem', opacity: 0.65, listStyle: 'none', marginBottom: '0.75rem' }}>
              <li><Link to="/" style={{ color: 'white' }}>Inicio</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Productos</li>
            </ol>
          </nav>
          <h1>Nuestros Productos</h1>
          <p>Más de 50 sabores en helados familiares, copas, postres y especialidades. Encontrá el tuyo.</p>
        </div>
      </section>
      
      <section aria-label="Catálogo de productos">
        <div className="container">
          
          <div className="filter-bar" role="tablist" aria-label="Filtrar productos por categoría">
            <button className={`tab-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')} role="tab" aria-selected={filter === 'all'}>Todos</button>
            <button className={`tab-btn ${filter === 'familiar' ? 'active' : ''}`} onClick={() => setFilter('familiar')} role="tab" aria-selected={filter === 'familiar'}>Familiares</button>
            <button className={`tab-btn ${filter === 'copa' ? 'active' : ''}`} onClick={() => setFilter('copa')} role="tab" aria-selected={filter === 'copa'}>Copas y Vasitos</button>
            <button className={`tab-btn ${filter === 'postre' ? 'active' : ''}`} onClick={() => setFilter('postre')} role="tab" aria-selected={filter === 'postre'}>Postres</button>
            <button className={`tab-btn ${filter === 'especial' ? 'active' : ''}`} onClick={() => setFilter('especial')} role="tab" aria-selected={filter === 'especial'}>Especialidades</button>
          </div>

          <div className="card-grid">
            {displayedProducts.map((prod, idx) => (
              <Reveal key={prod.id} delay={idx * 50} className="card" data-cat={prod.cat} itemScope itemType="https://schema.org/Product">
                <div className={`card-thumb ${prod.bg}`}>
                  <span role="img" aria-label={`Imagen referencial de ${prod.title}`} style={{ fontSize: '4rem' }}>{prod.emoji}</span>
                  {prod.badge && <span className="card-badge">{prod.badge}</span>}
                </div>
                <div className="card-body">
                  <p className="card-tag">{prod.tag}</p>
                  <h2 className="card-title" itemProp="name">{prod.title}</h2>
                  <p className="card-desc" itemProp="description">{prod.desc}</p>
                  <div className="card-footer">
                    <span className="card-price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                      <meta itemProp="priceCurrency" content="ARS" />
                      <meta itemProp="price" content={prod.rawPrice} />
                      <sub>$</sub> {prod.price}
                    </span>
                    <Link to="/promociones" className="btn btn-blue" style={{ padding: '0.42rem 1rem', fontSize: '0.8rem' }}>Comprar</Link>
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