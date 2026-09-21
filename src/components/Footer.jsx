import React from 'react';
import  { useNavigate } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
 const navigate = useNavigate();

  return (
    <footer className='footer'>
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Teresa Gaona Samanniego</h2>

          <p> Distribuidora Autorizada de la marca Romance.
              Moda que inspira, calidad que enamora.
          </p>
        </div>
        
        <div className='footer-links'>
          <h3>Enlaces: </h3>
          <a href="https://www.facebook.com/profile.php?id=61589283599435#"><FaFacebook />Facebook</a>
          <a href="https://www.instagram.com/distri_tere_gaona"><FaInstagram />Instagram</a>
          <a href="https://wa.me/595986886200"><FaWhatsapp />WhatsApp</a>
        </div>

        <div className="footer-location">
          <h3>Visítanos</h3>
          <p>Asunción, Paraguay</p>
          
          <a href="https://maps.app.goo.gl/qxGeyue8EyumbBTN7" target='_blank' rel='noopener noreferrer' className='footer-map-button'>
          Ver ubicación
          </a>
        </div>
      </div>

      <div className='footer-legal'>
        <button className='footer-legal-link' onClick={()=> navigate('/privacidad')}>Política de Privacidad</button>
        <span className='footer-legal-separator'> | </span>
        <button className='footer-legal-link' onClick={()=> navigate('/terminos')}>Términos y Condiciones</button>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Teresa Gaona Samaniego. Todos los derechos reservados.
        </p>
      </div>
      
    </footer>
  )
}

export default Footer
