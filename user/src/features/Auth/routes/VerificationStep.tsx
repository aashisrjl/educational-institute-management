import { useState } from 'react';
import { z } from 'zod';
import { Verification } from '../components/Verification';
import { VerificationInfo } from '../components/VerificationInfo';
import otpSchema from '../schema/otp';
import { useLocation, useNavigate } from 'react-router-dom';
import { Reverify } from '../components/Reverify';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useAuthStore } from '../store';

export const VerificationStep = () => {
  const [step, setStep] = useState(1);
  const currentPath = useLocation().pathname;
  const { email } = useAuthStore();
  const navigate = useNavigate();
  return (
    <>
      {step === 1 &&
        currentPath === ROUTES.PUBLIC.generateFullPath('VERIFICATION') && (
          <VerificationInfo
            onClickFunction={() => (email !== '' ? setStep(2) : navigate(-1))}
          />
        )}
      {step === 1 &&
        currentPath === ROUTES.PUBLIC.generateFullPath('REVERIFY') && (
          <Reverify
            onClick={() => (email !== '' ? setStep(2) : navigate(-1))}
          />
        )}
      {step === 2 && <Verification<z.infer<typeof otpSchema>> />}
    </>
  );
};
