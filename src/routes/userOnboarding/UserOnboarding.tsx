
import { useEffect, useState } from "react";
import ProcessInfo from "./components/ProcessInfo";
import EmailValidation from "./components/EmailValidation";


const UserOnboarding = () => {
  const [step, setStep] = useState<'info'|'validation'>('info');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return(
    <div className={`base-layout ${step === 'info' ? 'base-layout--yellow' : 'base-layout--blue'} u-pb-20`}>
        {step === 'info' && <ProcessInfo setStep={setStep} />}
        {step === 'validation' && <EmailValidation />}
    </div>
  )
}

export default UserOnboarding;
