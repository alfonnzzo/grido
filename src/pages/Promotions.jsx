import { Reveal } from '../Reveal';
import { useCountdown } from '../useCountdown';

function PromoTimer({ targetDate }) {
  const { days, hours, mins, secs, expired } = useCountdown(targetDate);
  
  if (expired) {
    return <span style={{ fontSize:'1rem', fontWeight: 700 }}>¡Oferta finalizada!</span>;
  }
  
  const pad = (num) => String(num).padStart(2, '0');

  return (
    <div className="countdown">
      <div className="cd-unit"><span className="cd-num">{pad(days)}</span><span className="cd-label">Días</span></div>
      <div className="cd-unit"><span className="cd-num">{pad(hours)}</span><span className="cd-label">Hrs</span></div>
      <div className="cd-unit"><span className="cd-num">{pad(mins)}</span><span className="cd-label">Min</span></div>
      <div className="cd-unit"><span className="cd-num">{pad(secs)}</span><span className="cd-label">Seg</span></div>
    </div>
  );
}

export function Promotions() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Promociones Exclusivas</h1>
          <p>Aprovechá los descuentos generados por tiempo limitado en canales presenciales y digitales.</p>
          <div className="bg-icon">🎁</div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="promo-banner">
            <div>
              <span className="promo-badge">Liquidación de Temporada</span>
              <h2 className="promo-title">2x1 en Potes de 1 Kilo</h2>
              <p className="promo-desc">Adquisición bonificada al 100% en la segunda unidad de igual o menor valor.</p>
              {/* Fecha estática ajustada según requerimiento previo */}
              <PromoTimer targetDate="2026-08-31T23:59:59" />
            </div>
            <div>
              <button className="btn btn-white">Términos y condiciones</button>
            </div>
          </div>

          <div className="promo-grid">
            <Reveal className="promo-card">
              <div className="promo-card-head color-2">
                <div className="discount">30<span>%</span></div>
                <h3>Descuento en Tortas Heladas</h3>
              </div>
              <div className="promo-card-body">
                <p>Descuento aplicado automáticamente en línea de caja abonando con tarjetas de crédito seleccionadas.</p>
                <div className="promo-validity">Válido hasta agotar stock.</div>
              </div>
            </Reveal>
            
            <Reveal delay={100} className="promo-card">
              <div className="promo-card-head color-3">
                <div className="discount">4x3</div>
                <h3>Bonificación en Postres</h3>
              </div>
              <div className="promo-card-body">
                <p>Comprando 4 cajas de Bombón Escocés o Suizo, el sistema bonifica el producto de menor cuantía.</p>
                <div className="promo-validity">Exclusivo consumo presencial.</div>
              </div>
            </Reveal>
            
            <Reveal delay={200} className="promo-card">
              <div className="promo-card-head color-4">
                <div className="discount">Envío<span>$0</span></div>
                <h3>Logística Bonificada</h3>
              </div>
              <div className="promo-card-body">
                <p>Costo de envío absorbido por la empresa en órdenes superiores a $15.000 generadas vía App Oficial.</p>
                <div className="promo-validity">Válido para todas las sucursales adheridas.</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}