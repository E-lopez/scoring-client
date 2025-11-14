import Button from "@/components/button/Button";
import { userTokenVerifier } from "@/hooks/useTokenVerify";
import { TokenService } from "@/services/tokenService/tokenService";
import { SecondsToMinutesSeconds } from "@/utils/functions/dataTime";
import { useEffect, useState } from "react";


const EmailValidation = () => {
  const [resendStatus, setResendStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle');
  const [count, setCounter] = useState(180);
  const { validateEncodedEmail } = userTokenVerifier();

  const counter = () => {
    if (count > 0) {
      setTimeout(() => setCounter(count - 1), 1000);
    } else {
      setResendStatus('idle');
      setCounter(180);
    }
  };

  const getDataFromParams = () => {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const email = atob(urlParams.get('data') || '');
    return JSON.parse(email);
  };

  const sendEmail = () => {
    const { email, created_at } = getDataFromParams();
    setResendStatus('sending');
    const paramsValidation = validateEncodedEmail(created_at);
    if(!paramsValidation.validated) {
      setResendStatus('error');
      return;
    }
    TokenService.sendVerificationEmail({ email: email })
    .then(() => {
      setResendStatus('sent');
    })
    .catch((e: Error) => {
      setResendStatus('idle');
      console.error("Error sending verification email:", e);
    });
  };

  useEffect(() => {
    if (resendStatus === 'sending') {
      counter();
    }
  }, [resendStatus, count]);

  return(
    <>
      <h1 className='u-left-text heading-primary u-mt-30'>Verificación de Identidad</h1>
      <div className="container u-center-v">
        <i className="bi-envelope-paper-heart-fill paragraph paragraph--xxl green u-mt-30"></i>
        <p className="paragraph paragraph--sm u-center-text u-mt-30">Haz click en el botón para verificar tu identidad.</p>
        <p className="paragraph paragraph--sm u-center-text u-mt-20"> Te enviaremos un link al correo que registraste. <br/> Visítalo y <strong>¡comienza tu proceso!</strong></p>
      </div>
      
      {
        {
          'sending': (
            <div className="card-default u-center-v u-mt-30">
              <p className="paragraph paragraph--sm gray bold u-center-text">
                Reenviar email en {SecondsToMinutesSeconds(count).minutes}:{SecondsToMinutesSeconds(count).seconds}
              </p>
            </div>
          ),
          'sent': (
            <div className="card-default u-center-v u-mt-30">
              <p className="paragraph paragraph--sm gray bold u-center-text">¡Revisa tu email!</p>
            </div>
          ),
          'idle': (
            <div className="base-button-wrap u-mt-30">
              <Button label="Enviar Email" method={sendEmail} />
            </div>
          ),
          'error': (
            <div className="base-button-wrap u-mt-30">
              <p className="paragraph paragraph--sm gray bold u-center-text">El link ha expirado. Contacta a quien te invitó.</p>
            </div>
          )
        }[resendStatus]
      }    
    </>
  )
}

export default EmailValidation;
