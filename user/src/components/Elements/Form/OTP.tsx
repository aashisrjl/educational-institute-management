import { FieldValues, useController } from 'react-hook-form';
import { FormWrapper } from './FormWrapper';
import { OTPProps } from './types';
import { HStack, PinInput } from '@chakra-ui/react';
import { OTPInput } from './OTPInput';

export const OTP = <TFieldValues extends FieldValues>({
  name,
  control,
  label,
  length,
  ...rest
}: OTPProps<TFieldValues>) => {
  const otpComponent = Array.from({ length: length }, (_, i) => (
    <OTPInput key={i} />
  ));

  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const { onChange } = field;
  return (
    <FormWrapper name={name} label={label} error={error}>
      <HStack width={'100%'} justifyContent={'space-between'}>
        <PinInput otp={true} placeholder="" onChange={onChange} {...rest}>
          {otpComponent}
        </PinInput>
      </HStack>
    </FormWrapper>
  );
};
