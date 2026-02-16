import { FieldValues } from 'react-hook-form';

import { Input } from './Input';
import {
  CheckBoxProps,
  ImageInputProps,
  InputProps,
  MultiCheckBoxProps,
  OTPProps,
  RadioButtonProps,
  RatingInputProps,
  ReactSelectProps,
  SelectProps,
  TextfieldProps,
} from './types';
import { Select } from './Select';
import { Password } from './Password';
import { DateInput } from './DatePicker';
import { OTP } from './OTP';
import { ImageUpload } from './ImageUpload';
import { RadioInput } from './RadioInput';
import { SingleSelect } from './SingleSelect';
import { CheckBox } from './Checkbox';
import { Textfield } from './Textfield';
import { MultiSelect } from './MultiSelect';
import { RatingInput } from './RatingInput';
import { MultiCheckBox } from './MultiCheckBox';

const FormControl = <TFieldValues extends FieldValues>({
  inputControl,
  ...rest
}: FormControlProps<TFieldValues>) => {
  switch (inputControl) {
    case 'input':
      return <Input {...(rest as InputProps<TFieldValues>)} />;

    case 'password':
      return <Password {...(rest as InputProps<TFieldValues>)} />;

    case 'select':
      return <Select {...(rest as SelectProps<TFieldValues>)} />;

    case 'date':
      return <DateInput {...(rest as InputProps<TFieldValues>)} />;

    case 'otp':
      return <OTP {...(rest as OTPProps<TFieldValues>)} />;

    case 'image_upload':
      return <ImageUpload {...(rest as ImageInputProps<TFieldValues>)} />;

    case 'radio':
      return <RadioInput {...(rest as RadioButtonProps<TFieldValues>)} />;

    case 'single_select':
      return <SingleSelect {...(rest as ReactSelectProps<TFieldValues>)} />;

    case 'multi_select':
      return <MultiSelect {...(rest as ReactSelectProps<TFieldValues>)} />;

    case 'check_box':
      return <CheckBox {...(rest as CheckBoxProps<TFieldValues>)} />;

    case 'multi_check':
      return <MultiCheckBox {...(rest as MultiCheckBoxProps<TFieldValues>)} />;

    case 'textarea':
      return <Textfield {...(rest as TextfieldProps<TFieldValues>)} />;

    case 'rating':
      return <RatingInput {...(rest as RatingInputProps<TFieldValues>)} />;

    default:
      return null;
  }
};

export default FormControl;

export type InputControlTypes =
  | 'input'
  | 'password'
  | 'select'
  | 'date'
  | 'otp'
  | 'image_upload'
  | 'radio'
  | 'single_select'
  | 'check_box'
  | 'multi_check'
  | 'textarea'
  | 'multi_select'
  | 'rating';

export type FormControlProps<TFieldValues extends FieldValues> = {
  inputControl: InputControlTypes;
} & (
  | InputProps<TFieldValues>
  | SelectProps<TFieldValues>
  | OTPProps<TFieldValues>
  | RadioButtonProps<TFieldValues>
  | ReactSelectProps<TFieldValues>
  | CheckBoxProps<TFieldValues>
  | MultiCheckBoxProps<TFieldValues>
  | TextfieldProps<TFieldValues>
  | RatingInputProps<TFieldValues>
  | ImageInputProps<TFieldValues>
);
