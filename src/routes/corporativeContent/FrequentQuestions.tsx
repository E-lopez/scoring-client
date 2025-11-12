import { useState } from "react";
import { Link } from "react-router-dom";
import faqs from "./models/faqs";

const FrequentQuestions = () => {  
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return(
     <div className="corporate-content corporate-content--yellow">
      <div className="corporate-content__info">
        <h1 className='u-center-text heading-primary'>Preguntas frecuentes</h1>
        <h2 className="paragraph paragraph--sm u-justify-text u-mt-10 u-mb-20">
          Encuentra respuestas a las preguntas más comunes sobre nuestros servicios.
        </h2>
      </div>
        
      <div className="corporate-content__info">
        {faqs.map((item, index) => (
          <div className="corporate-content__faq" key={item.title+index}>
            <button 
              className="corporate-content__faq-title heading-secondary"
              onClick={() => setActiveCard(item.title+index)}
            >
              {item.title}
              <i className='bi-plus-circle-fill' style={{fontSize: '2rem'}}></i>
            </button>
            {item.title+index === activeCard && 
              <p className="paragraph corporate-content__faq-content">
                {item.content}
              </p>
            }
          </div>
        ))}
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

export default FrequentQuestions;
