import { useEffect, useRef } from "react";
import { useScroll } from "@/hooks/domEvents/useScroll";
import { startButton } from "@/animations/home/startbutton/startButton";
import icon from '@assets/play.png'
import { useMatchMedia } from "@/hooks/domEvents/useMatchMedia";
import { Link } from "react-router-dom";


const StartButton = () => {  
  const targetRef: any = useRef();
  const { scrollTop, scrollDir, scrolledProp } = useScroll();
  const { query } = useMatchMedia();

  useEffect(() => {
    startButton(targetRef, scrollDir, scrolledProp, query);
  }, [scrollTop]);

  return(
    <Link 
      className="start-button" 
      ref={targetRef}
      to="onboarding"
    >
      <img src={icon} alt='' />
      <p>Comienza aquí!</p>
    </Link>
  )
}

export default StartButton;
