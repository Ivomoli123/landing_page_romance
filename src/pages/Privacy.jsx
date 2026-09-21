import React from 'react'
import '../styles/Privacy.css'
const Privacy = () => {
  return (
    <div className='policy-page'>
      <h1 className='policy-title'>Política de privacidad</h1>
      <p className='policy-updated'>Última actualización : junio de 2025</p>

     <section className='policy-section'>
      <p className='policy-text'>
        En <strong>Distribuidora Teresa Gaona Samaniego</strong>, distribuidora autorizada de la marca Romance en Paragguay,
        nos comprometemos a proteger tu privacidad. Esta política explica que información recopilamos, cómo la usamos y cómo
        la protegemos cuando visitas nuestro sitio web o te contactás con nosotros.
      </p>
     </section>

     {/* Primera seccion */}
     <section className='policy-section'>
      <h2 className='policy-subtitle'>1.Información que recopilamos</h2>
      <p className='policy-text'>
        Cuando te comunicás con nosotros a través de  WhatsApp o visitás nuestro sitio web,
        podemos recopilar la siguiente información:
      </p>
      <ul className='policy-list'>
        <li>Nombre y apellido (cuando nos contactás voluntariamente).</li>
        <li>Foto frontal y reverso de la Cedula de identidad</li>
        <li>Número de teléfono a través de WhatsApp</li>
        <li>Información sobre los productos que consultás o solicitás</li>
        <li>Dirección de entrega, SOLO si realizas una compra</li>
        <li>Horario de entrega</li>
      </ul>
      <p className='policy-text'><strong>NO recopilamos</strong> datos de tarjeta de crédito, contraseñas ni información bancaria de ningún tipo</p>
     </section>


     {/* Segunda seccion */}
    <section className='policy-section'>
      <h2 className='policy-subtitle'>2.Cómo usamos tu información</h2>
      <p className='policy-text'>
        La información que nos proporcionás se usa exclusivamente para: 
      </p>
      <ul className='policy-list'>
        <li>Responder tus consultas sobre productos Romance.</li>
        <li>Porcesar y coordinar tus pedidos a través de WhatsaApp.</li>
        <li>Coordinar la entrega de productos.</li>
        <li>Enviarte información sobre novedades o promociones, solo si nos lo solicitás.</li>
      </ul>
    </section>


     {/* Tercera seccion */}
     <section className='policy-section'>
      <h2 className='policy-subtitle'>3. Comparto de datos con terceros</h2>
      <p className='policy-text'>
        <strong>NO vendemos, alquilamos ni compartimos</strong> tu información personal con terceros,
        salvo en los casos necesarios para completar la entrega de tu pedido (por ejemplo, servicios de mensajería)
        o cuando la Ley paraguaya nos lo exija.
      </p>
    </section>


     {/* Cuarta seccion */}
     <section className='policy-section'>
      <h2 className='policy-subtitle'>4. WhatsApp y comunicación</h2>
      <p className='policy-text'>
        Al contactarse con nosotros por WhatsApp, aceptas que la comunicación esté sujeta a las
        políticas de privacidad de WhatsApp / Meta. Te recomendamos revisar sus términos en {''}
        <a href="https://www.whatsapp.com/legal/privacy-policy" target='_blank' rel='noopener no referrer' className='policy-link'>
         whatsapp.com/legal/privacy-policy
        </a>
        .
      </p>
    </section>


     {/* Quinta seccion */}
     <section className='policy-section'>
      <h2 className='policy-subtitle'>5.Cookies y rastreo</h2>
      <p className='policy-text'>
        Este sitio web es informativo y no utiliza cookies de rastreo ni herraminetas de análisis
        de comportamiento del ususario en este momento.
      </p>
    </section>


     {/* Sexta seccion */}
     <section className='policy-section'>
      <h2 className='policy-subtitle'>6.Tus derechos</h2>
      <p className='policy-text'>
        Tenés derecho a solicitar en cualquier momento:
      </p>
      <ul className='policy-list'>
        <li>Acceso a los datos personales que tengamos sobre vos.</li>
        <li>Corrección de datos incorrectos o desactualizados.</li>
        <li>Eliminación de tu información de nuestros registros.</li>
      </ul>
      <p className='policy-text'>
        Para ejercer cualquiera de estos derechos, contactanos por WhatsApp.
      </p>
    </section>


     {/* Septima seccion */}
     <section className='policy-section'>
      <h2 className='policy-subtitle'>7.Cambios a esta política</h2>
      <p className='policy-text'>
        Podemos actualizar esta Política de Privacidad ocasionalmente. Cualquier cambio será
        publicado en esta página con la fecha de actualización correspondiente.
      </p>
    </section>


     {/*Seccion de contactos */}
     <section className='policy-section'>
      <h2 className='policy-subtitle'>¿Tenés alguna pregunta?</h2>
      <p className='policy-text'>
        Si tenés dudas sobre esta política, podés contactarnos directamente por WhatsApp: 
      </p>
      <a href="https://wa.me/595986886200" target='_blank' rel='noopener noreferrer' className='policy-cta-button'>Contactar por WhatsApp</a>
    </section>
      
    </div>
  )
}

export default Privacy
