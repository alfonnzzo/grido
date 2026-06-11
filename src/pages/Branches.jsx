import { Reveal } from '../Reveal';

export function Branches() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Red de Sucursales</h1>
          <p>Localizá la franquicia operativa más cercana a tu ubicación para gestionar pedidos presenciales o retiros.</p>
          <div className="bg-icon">📍</div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="coverage-stats">
            <div className="cov-stat"><span className="cov-num">+1900</span><span className="cov-label">Sucursales Activas</span></div>
            <div className="cov-stat"><span className="cov-num">24</span><span className="cov-label">Provincias</span></div>
            <div className="cov-stat"><span className="cov-num">4</span><span className="cov-label">Países en la Región</span></div>
            <div className="cov-stat"><span className="cov-num">365</span><span className="cov-label">Días Operativos</span></div>
          </div>

          <div className="branch-layout">
            <div>
              <div className="branch-search-bar">
                <input type="text" placeholder="Ingrese ciudad, barrio o código postal..." />
                <button>Ejecutar búsqueda</button>
              </div>
              
              <div className="branch-grid">
                <Reveal className="branch-card">
                  <div className="b-icon">🏬</div>
                  <div>
                    <h4 className="branch-name">Sede Central - Norte</h4>
                    <p className="branch-addr">Av. San Martín 1234, CABA</p>
                    <p className="branch-hours">Lunes a Domingo: 11:00 - 00:00</p>
                    <span className="open-badge open">Operativa</span>
                  </div>
                </Reveal>
                
                <Reveal delay={100} className="branch-card">
                  <div className="b-icon">🏬</div>
                  <div>
                    <h4 className="branch-name">Nodo Plaza Belgrano</h4>
                    <p className="branch-addr">Belgrano 456, Córdoba Capital</p>
                    <p className="branch-hours">Lunes a Domingo: 10:00 - 23:00</p>
                    <span className="open-badge open">Operativa</span>
                  </div>
                </Reveal>
                
                <Reveal delay={200} className="branch-card">
                  <div className="b-icon">🏬</div>
                  <div>
                    <h4 className="branch-name">Anexo Sur - Rosario</h4>
                    <p className="branch-addr">Av. Rivadavia 789, Santa Fe</p>
                    <p className="branch-hours">Lunes a Domingo: 12:00 - 01:00</p>
                    <span className="open-badge closed">Fuera de servicio</span>
                  </div>
                </Reveal>
              </div>
            </div>
            
            <aside className="ad-sidebar">
               <div className="ad-box">
                 <h3>Gestión de Franquicias</h3>
                 <p>Incorpórese a nuestra red comercial operando su propia sucursal física.</p>
                 <button className="btn btn-white btn-full" style={{ marginTop: '1rem' }}>Solicitar dossier</button>
               </div>
               <div className="ad-box ad-box-blue">
                 <span className="ad-box-label">App</span>
                 <h3>Ecosistema Digital</h3>
                 <p>Descargue la aplicación oficial para acceder al sistema de fidelización.</p>
               </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}