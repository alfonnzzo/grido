import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo">
              gri<span className="accent">do</span>
            </Link>
            <p>Llevando momentos felices a cada hogar. Helados de calidad para compartir en familia o con amigos.</p>
          </div>
          
          <div className="footer-col">
            <h4>Empresa</h4>
            <ul>
              <li><Link to="/nosotros">Sobre nosotros</Link></li>
              <li><Link to="/franquicias">Franquicias</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Productos</h4>
            <ul>
              <li><Link to="/productos?cat=tortas">Tortas y Postres</Link></li>
              <li><Link to="/productos?cat=helados">Helados</Link></li>
              <li><Link to="/promociones">Promociones</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Legales</h4>
            <ul>
              <li><Link to="/terminos">Términos y Condiciones</Link></li>
              <li><Link to="/privacidad">Política de Privacidad</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Grido. Todos los derechos reservados.</p>
          <span className="seo-note">Desarrollo Multiplataforma</span>
        </div>
      </div>
    </footer>
  );
}