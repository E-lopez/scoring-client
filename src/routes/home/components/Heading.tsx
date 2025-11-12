import { useEffect, useRef } from "react";
import { useScroll } from "@/hooks/domEvents/useScroll";
import { animationMethod } from "@/animations/home/sections/sections";
import { useMatchMedia } from "@/hooks/domEvents/useMatchMedia";


const Heading = () => {  
  const targetRef: any = useRef();
  const { scrollTop, scrollDir } = useScroll();
  const { query } = useMatchMedia();

  useEffect(() => {
    animationMethod(query, 'main', targetRef, scrollTop, scrollDir);
  }, [scrollTop]);

  return(
    <div className="heading-container" ref={targetRef}>
      <h2 
      className="heading-sub u-center-text">Confianza como</h2>
      <h2 
      className="heading-sub u-center-text">servicio</h2>
      <h1
        className="brand"
      >
        k<span className="blue">r</span>edi
      </h1>
    </div>
  )
}

export default Heading;
