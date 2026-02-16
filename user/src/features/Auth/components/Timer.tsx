import { Button, Flex, Text } from '@chakra-ui/react';
import { useCountDownTimer } from '@eduPlatform/hooks/usetimer';
import { useOTPForm } from '../hooks/form/useOTPForm';
import { TimerProps } from './type';
import { Resend } from '@eduPlatform/assets/svg';

export const Timer = ({ verifyType }: TimerProps) => {
  const { minutes, seconds, time, restartTime } = useCountDownTimer(180);
  const { onRequestResetResend, onResendOTP } = useOTPForm();
  return (
    <>
      <Button
        isDisabled={time > 0}
        variant={'ghost'}
        _disabled={{ opacity: 1 }}
        onClick={() =>
          verifyType === 'reset-password'
            ? onRequestResetResend(restartTime)
            : onResendOTP(restartTime)
        }
        color={'gray.600'}
        display={'flex'}
        gap={2}
        fontSize={'sm'}
      >
        <Resend />
        <Text>Resent OTP</Text>

        {time > 0 && (
          <Flex>
            <Text>{'('}</Text>
            <Text display={'inline-block'} color={'error.500'}>
              {minutes}:{seconds >= 10 ? seconds : '0' + seconds}
            </Text>
            <Text>{')'}</Text>
          </Flex>
        )}
      </Button>
    </>
  );
};
