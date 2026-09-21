import '../styles/HeroSection.css'
const videoURL = "https://res.cloudinary.com/yexs6p6o/video/upload/v1790008834/Publicidad_Romance_16_9.mp4";


const HeroSection = () => {
  return (
    <section className='hero-section'>
     
     <video className='hero-video' src={videoURL} autoPlay loop controls playsInline />

     <div className='hero-overlay' />

     <div className='hero-content'>
      <h1 className='hero-title'>
        Moda que inspira, calidad que enamora
      </h1>
     </div>

     <p className='heo-description'>
       Descubrí la colección de Romance y encontrá prendas para realzar
        tu estilo, con calidad, elegancia y diseños que te hacen sentir única.
     </p>

     <p className='hero-trust'>
       Comprá con confianza a través de una distribuidora autorizada de la marca Romance.
     </p>

     <div className='hero-cta'>
      <a href="https://wa.me/595986886200" target='_blank' rel='noopener noreferrer'>Contáctame al WhatsApp</a>
     </div>

    </section>
  )
}

export default HeroSection;