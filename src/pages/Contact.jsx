import { useState } from 'react';
import { Reveal } from '../Reveal';

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    
    // Simulación de latencia de red para el envío de datos
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      event.target.reset();
      
      // Desmontaje del mensaje de éxito
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Atención al Cliente</h1>
          <p>Seleccione el canal de comunicación que mejor se adapte a sus requerimientos administrativos o comerciales.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="channels-grid">
            <Reveal className="channel-card">
              <div className="ch-badge"><span className="ch-letter">WA</span></div>
              <h3 className="channel-title">Soporte Chatbot</h3>
              <p className="channel-desc">Asistencia automatizada y derivación a operadores reales.</p>
              <a href="#" className="channel-link">+54 9 11 1234-5678</a>
            </Reveal>
            
            <Reveal delay={100} className="channel-card">
              <div className="ch-badge"><span className="ch-letter">EM</span></div>
              <h3 className="channel-title">Correo Electrónico</h3>
              <p className="channel-desc">Recepción de documentación, facturación y consultas formales.</p>
              <a href="mailto:hola@grido.com" className="channel-link">hola@grido.com</a>
            </Reveal>
            
            <Reveal delay={200} className="channel-card">
              <div className="ch-badge"><span className="ch-letter">TL</span></div>
              <h3 className="channel-title">Línea Telefónica</h3>
              <p className="channel-desc">Atención de Lunes a Viernes (09:00 a 18:00 hs).</p>
              <a href="tel:08001234567" className="channel-link">0800-123-4567</a>
            </Reveal>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <h2>Mesa de Ayuda</h2>
              <p>Complete los parámetros requeridos. Un analista de servicio procesará su ticket en un plazo no mayor a 24 horas hábiles.</p>
              
              <div className="contact-item">
                <div className="c-icon"><span className="c-icon-text">HQ</span></div>
                <div className="c-text">
                  <strong>Administración Central</strong>
                  <span>Av. Gral. Paz 123, Provincia de Córdoba, Argentina</span>
                </div>
              </div>

              <div className="contact-ad-box bg-ice" style={{ color: 'var(--navy)' }}>
                <span className="contact-ad-label">FAQ</span>
                <h3>Documentación</h3>
                <p>Verifique nuestra base de conocimientos antes de emitir un ticket de soporte.</p>
              </div>
            </div>

            <Reveal className="form-card">
              <h3>Ingreso de Ticket</h3>
              <form onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Razón Social / Nombre</label>
                    <input type="text" required placeholder="Ingrese el nombre completo" />
                  </div>
                  <div className="form-group">
                    <label>Dirección de Email</label>
                    <input type="email" required placeholder="usuario@dominio.com" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Tipología del requerimiento</label>
                  <select required>
                    <option value="">Seleccione una categoría</option>
                    <option value="consulta">Consulta de productos</option>
                    <option value="reclamo">Gestión de reclamos</option>
                    <option value="franquicia">Alta de franquicia</option>
                    <option value="rrhh">Recursos Humanos</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Descripción detallada</label>
                  <textarea required placeholder="Especifique el motivo de su solicitud..."></textarea>
                </div>
                
                <div className="form-group checkbox-row">
                  <input type="checkbox" id="terms" required />
                  <label htmlFor="terms">Acepto los términos de procesamiento de datos personales.</label>
                </div>
                
                <button type="submit" className="btn btn-blue btn-full" disabled={loading}>
                  {loading ? 'Procesando envío...' : 'Confirmar transmisión'}
                </button>
                
                {submitted && (
                  <div className="success-msg">
                    Transmisión exitosa. El ticket ha sido registrado correctamente.
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}