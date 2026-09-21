
import React from 'react'

const Terms = () => {
  return (
    <div className='policy-page'>
        <h1 className='policy-title'>Términos y Condiciones</h1>
        <p className='policy-updated'>Última actualización: junio de 2025</p>

        <section className='policy-section'>
            <p className='policy-text'>
                Bienvenida/o al sitio web de <strong>Distribuidora Teresa Gaona Samaniego</strong>,
                distribuidora autorizada de la marca Romance en Paraguay. Al usar este sitio web o
                contactarnos, aceptás los siguientes términos y condiciones. Leélos con atención.
            </p>
        </section>

        {/*Secciones*/}

        {/*Primera seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>1.Sobre nosotros</h2>
            <p className='policy-text'>
                Somos un distribuidora autorizada de la marca <strong>Romance</strong> con sede 
                en Asunción, Paraguay. No somos la empresa fabricante, sino un canal de venta 
                official autorizado para comercializar sus productos en el mercado local. 
            </p>
        </section>

        {/*Segunda seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>2. Uso del sitio web</h2>
            <p className='policy-text'>
                Este sitio web tiene un fin exclusivamente informativo. Está diseñado ara que puedas 
                conocer nuestra distribuidora, ver información de contacto y comunicarte con nosotros.
                Al usarlo aceptás:
            </p>
            <ul className='policy-list'>
                <li>NO usarlo con fines ilegales o contrarios a estos términos.</li>
                <li>NO intentar dañar, hackear o interrumpir el funcionamiento del sitio.</li>
                <li>NO reproducir el contenido del sitio sin autorización escrita nuestra.</li>                
            </ul>
        </section>

        {/*Tercera seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>3.Proceso de compra</h2>
            <p className='policy-text'>
                Las compras <strong>no se realizan directamente en el sitio web</strong>.
                Todo el proceso de pedidos se gestiona a través de <strong>WhatsApp</strong>.
                Al realizar un pedido, acordás con nosotros los detalles del producto, el producto
                y la forma de entrega o retiro.
            </p>

            <p className='policy-text'>
                El pedido queda confirmado únicamente cunado ambas partes (vos y nosotros) acordamos 
                los términos por escrito en el chat de WhatsApp.
            </p>
        </section>

        {/*Cuarta seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>4.Precios y disponibilidad</h2>
            <p className='policy-text'>
                Los precios de los productos están sujetos a cambios sin previo aviso, conforme a los 
                precios oficiales de la marca Romance y las condiciones del mercado. La disponibilidad
                de stock se confirma al momento de realizar el pedido por WhatsApp.
            </p>
        </section>

        {/*Quinta seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>5.Formas de pago</h2>
            <p className='policy-text'>
                Las formas de pago aceptadas se informan al momento de coordinar el pedido por WhatsApp.
                Podemos aceptar transferencias bancarias, pagos en efectivo u otras modalidades que se acordarán
                en cada caso.
            </p>
        </section>

        {/*Sexta seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>6.Entregas y envíos</h2>
            <p className='policy-text'>
                Las condiciones de entrega (zona de cobertura, costo de envío y tiempos estimados )
                se informan al momento de confirmar el pedido. Hacemos lo posible por cumplir los 
                plazos acordados, pero estos pueden variar por razones fuera de nuestro control.
            </p>
        </section>

        {/*Septima seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>7.Cambiosy devoluciones</h2>
            <p className='policy-text'>
                Aceptamos cambios de talla o producto dentro de las siguientes condiciones:
            </p>
            <ul className='policy-list'>
                <li>El producto debe estar en perfectas condiciones: sin uso, sin lavar y co etiquetas originales.</li>
                <li>El cambio debe solicitarse dentro de los <strong>7 dias corridos</strong>desde la recepción del pedido.</li>
                <li>El costo de envío para el cambio puede estar a cargo del cliente según el caso.</li>
            </ul>
            <p className='policy-text'>
                Las devoluciones por defectos de fabricación se evalúan caso a caso. Para iniciar
                cualquier proceso, contactanos por WhatsApp con fotos del producto.
            </p>
        </section>

        {/*Octava seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>8.Propiedad intelectual</h2>
            <p className='policy-text'>
                El nombre, logotipo y marca <strong>Romance</strong> son proiedad de la empresa fabricante.
                El contenido de este sitio web (textos, imágenes, videos, logotipo y diseños) son propiedad de 
                Distribuidora Autorizada Teresa Gaona Samaniego. Queda prohibida su reproducción sin autorización.
            </p>
        </section>

        {/*Novena seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>9.Limitación de responsabilidad</h2>
            <p className='policy-text'>
                Como Distribuidora autorizada, somos responsables de la correcta entrega de los productos
                que comercializamos. NO somos responsables por defectos de fabricación, los cuales deben 
                ser gestionados directamentecon la marca Romance si aplican garantías del fabricante.
            </p>
        </section>

        {/*Decima seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>10.Modificaciones a estos términos</h2>
            <p className='policy-text'>
                Nos reservamos el derecho de actualizar estos Términos y Condiciones en cualquier
                momento. Los cambios serán publicados en esta página. Al continuar usando el sitio
                después de cualquier modificación, aceptás los nuevos términos.
            </p>
        </section>

        {/*11 seccion*/}
        <section className='policy-section'>
            <h2 className='policy-subtitle'>11.Ley apicable</h2>
            <p className='policy-text'>
                Estos terminos se rigen por las leyes de la República del Paraguay. Cualquier
                disputa será resuelta en los tribunales competentes de Asunción, Paraguay.
            </p>
        </section>

        <section className='policy-section'>
            <h2 className='policy-subtitle'>¿Tenés preguntas sobre nuestros términos?</h2>
            <p className='policy-text'>
                Estamos disponibles para aclarar cualquier duda.Contactanos por WhatsApp
            </p>
            <a href="https://wa.me/595986886200" target='_blank' rel='noopener noreferrer' className='policy-cta-button'>
            Conatctar por WhatsApp
            </a>
        </section>      
    </div>
  )
}

export default Terms