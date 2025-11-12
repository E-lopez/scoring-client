import { Link } from "react-router-dom";

const content = {
  title: '¿Cómo funciona?',
  description: 'El proceso tiene 3 pasos.',
  steps: [
    'Creemos en la honestidad y la transparencia. Por eso nos creamos mecanismos de evaluación crediticia alternativos, distintos a los del sistema tradicional.',

  ]
}

const WhoWeAre = () => {   
  return(
    <div className="corporate-content corporate-content--gray">
      <div className="corporate-content__info">
        <h1 className='u-center-text heading-primary'>¿Quiénes somos?</h1>
        <h2 className="paragraph paragraph--sm u-justify-text u-mt-10 u-mb-20">
          Somos una empresa dedicada a la inclusión financiera que busca entregar soluciones de crédito a personas con dificultad para acceder a la banca tradicional.
        </h2>
      </div>
        
      <div className="card-default card--yellow">
        <p className="paragraph"> Creemos en la honestidad y la transparencia. Por eso creamos mecanismos de evaluación crediticia alternativos, distintos a los del sistema tradicional.</p>
      </div>

      <div className="corporate-content__info">
        <p className="paragraph paragraph--sm u-justify-text u-mt-30">La empresa se originó en 2022 a causa de una compra con tarjeta de crédito. Al revisar el extracto nos dimos cuenta del costo real de la deuda y entendimos porqué "el tarjetazo" es una barrera para el crecimiento de la gente.</p>
        <p className="paragraph paragraph--sm u-justify-text u-mt-30">Pero no sólo existen las tarjetas de crédito. También hay préstamos informales y otras alternativas que pueden ser incluso más costosas y riesgosas.</p>
        <p className="paragraph paragraph--sm u-justify-text u-mt-30">Lo peor del asunto es que muchos no tienen otra opción. Personas honestas con malos records de crédito, con contratos de prestación de servicio que no pueden acceder a la banca, emprendedores y mujeres cabeza de hogar...</p>

        <div className="card-default card--yellow">
          <p className="paragraph paragraph--sm u-center-text u-pr-20 u-pl-20">A raíz de todo esto, <strong>fundamos kredi.</strong></p>
        </div>
        
        <p className="paragraph paragraph--sm u-center-text u-mt-20">Hemos ayudado a gente en situaciones similares a encontrar soluciones de crédito justas y accesibles. <br/>Nos hemos esforzado por <strong>ayudarlos a crecer.</strong></p>
      </div>
      <div className="base-button-wrap">
        <Link 
          className="base-button base-button__button base-button__button--green u-mt-30 u-mb-30" 
          to="/survey"
        >
          <p className="label">¡Empieza aquí!</p>
        </Link>
      </div>
    </div>
  )
}

export default WhoWeAre;
