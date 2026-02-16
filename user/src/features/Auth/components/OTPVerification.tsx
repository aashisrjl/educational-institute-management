import { Button, VStack } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { FieldValues } from 'react-hook-form';
import { useAuthStore } from '../store';
import { OTPVerificationProps } from '../types';
import { Timer } from './Timer';

export const OTPVerification = <TFieldValues extends FieldValues>({
  name,
  type,
  control,
  onClickFunction,
  isLoading = false,
}: OTPVerificationProps<TFieldValues>) => {
  const { otp } = useAuthStore();
  return (
    <VStack gap={{ base: 6, lg: 8 }}>
      <VStack gap={4}>
        <FormControl
          name={name}
          inputControl={'otp'}
          control={control}
          length={6}
          defaultValue={otp}
        />
        <Timer />
      </VStack>
      <Button
        width={'100%'}
        display={'flex'}
        type={type}
        isLoading={isLoading}
        onClick={onClickFunction ? onClickFunction : undefined}
      >
        Verify
      </Button>
    </VStack>
  );
};
