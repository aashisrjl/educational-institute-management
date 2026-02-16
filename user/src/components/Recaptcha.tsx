import { Flex } from '@chakra-ui/react';
import { RECHAPTCHA_SITE_KEY } from '@eduPlatform/constants';
import { RefObject } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

export const Recaptcha = ({
  captchaRef,
  verifyCaptcha,
}: {
  captchaRef: RefObject<ReCAPTCHA>;
  verifyCaptcha: (value: string) => void;
}) => {
  return (
    <Flex
      maxW={{ base: 64, sm: 'unset' }}
      transform={{ base: 'scale(0.85)', sm: 'unset' }}
      transformOrigin="0 0"
    >
      <ReCAPTCHA
        sitekey={RECHAPTCHA_SITE_KEY}
        onChange={(value) => verifyCaptcha(value ?? '')}
        ref={captchaRef}
      />
    </Flex>
  );
};
