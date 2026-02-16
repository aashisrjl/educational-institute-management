import {
  BoxProps,
  InputProps as ChakraInputProps,
  PinInputProps as ChakraOTPProps,
  SelectProps as ChakraSelectProps,
  CheckboxProps,
  RadioGroupProps,
  RadioProps,
  TextareaProps,
} from '@chakra-ui/react';
import { Control, FieldError, FieldPath, FieldValues } from 'react-hook-form';
import { Props } from 'react-select';
import { RatingProps } from 'react-simple-star-rating';

export type InputProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  placeholder?: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  isDisabled?: boolean;
  required?: boolean;
  hasBorder?: boolean;
  hasCropper?: boolean;
  aspectRatio?: number;
} & ChakraInputProps;

export type FormWrapperProps = {
  label?: string;
  name: string;
  error?: FieldError;
  children: React.ReactNode;
  required?: boolean;
};

export type SelectProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  options: string[];
  placeholder?: string;
} & ChakraSelectProps;

type PinInputProps = Omit<ChakraOTPProps, 'children'>;

export type OTPProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  length: number;
} & PinInputProps;

export type RadioButtonProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  radioLabels?: selectOptionType[];
  values?: string[];
  columns: number | object;
  required: boolean;
  hasNumber?: boolean;
} & RadioGroupProps;

export type RadioProp = {
  label?: string | ImageSelectOptionType;
  values?: string;
  hasImage?: boolean;
  index: number;
  number?: string;
} & RadioProps;

export type ReactSelectProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  selectOption?: selectOptionType[];
  required?: boolean;
  isSearchable?: boolean;
  hasNoBorder?: boolean;
  selectedOptions?: selectOptionType[];
  setSelectedOptions?: React.Dispatch<React.SetStateAction<selectOptionType[]>>;
} & Props;

export type selectOptionType = {
  value: string;
  label: string | ImageSelectOptionType;
  hasImage?: boolean;
};

export type ImageSelectOptionType = {
  text: string;
  image: string[];
};

export type CheckBoxProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  checkBoxLabel: string | React.ReactNode;
  value: string;
  required: boolean;
} & CheckboxProps;

export type TextfieldProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  placeholder?: string;
  isDisabled?: boolean;
  required?: boolean;
  hasBorder?: boolean;
} & TextareaProps;

interface BaseProps extends RatingProps {
  readonly: boolean;
}

export type RatingInputProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  readonly:
    | (BaseProps & { readonly: true; handleRating?: never })
    | (BaseProps & { readonly: false; handleRating: (rate: number) => void });
  required?: boolean;
} & RatingProps;

export type ImageInputProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  label?: string;
  placeholder?: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  isDisabled?: boolean;
  required?: boolean;
  hasBorder?: boolean;
  hasCropper?: boolean;
  aspectRatio?: number;
  previewComponent?: React.ElementType;
  uploadComponent: React.ReactNode;
  remarksComponent?: React.ReactNode;
  componentProps?: BoxProps;
  isDeleteable?: boolean;
};

export type MultiCheckBoxProps<TFieldValues extends FieldValues> = {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues, unknown>;
  checkboxValues: {
    label: React.ReactNode;
    value: number | string;
    count?: number;
  }[];
  required: boolean;
} & CheckboxProps;
