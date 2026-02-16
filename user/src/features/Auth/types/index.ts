import { Control, FieldPath, FieldValues } from 'react-hook-form';

export type LoginForm = {
  email: string;
  password: string;
};

export type RegisterForm = {
  name: string;
  email: string;
  mobile_number: string;
  dob: string;
  education_level: string;
  address: string;
  password: string;
  confirm_password: string;
};

export type OTPForm = {
  otp_code: string;
};

export type PasswordForm = {
  new_password: string;
  confirm_new_password: string;
};

export type StepperFormProps<TFieldValues extends FieldValues> = {
  control?: Control<TFieldValues, unknown>;
  onClickFunction?: () => void;
  type?: 'button' | 'reset' | 'submit' | undefined;
  button?: React.ReactNode;
  verifyType?: 'verify' | 'reset-password';
  name?: FieldPath<TFieldValues>[];
  buttonText?: string;
  isLoading?: boolean;
  options?: Record<string, unknown>[];
  isButtonDisabled?: boolean;
  onBackClickFunction?: () => void;
  hasBackButton?: boolean;
  captcha?: React.ReactNode;
};

export type OTPVerificationProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues, unknown>;
  onClickFunction?: () => void;
  verifyType?: 'verify' | 'reset-password';
  name: FieldPath<TFieldValues>;
  type: 'submit' | 'button' | 'reset' | undefined;
  isLoading?: boolean;
};
