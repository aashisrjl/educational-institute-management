import { FieldValues } from 'react-hook-form';
import FormControl from './FormControl';
import { InputProps } from './types';

export const DateInput = <TFieldValues extends FieldValues>(
  props: InputProps<TFieldValues>,
) => {
  return <FormControl inputControl="input" type="date" {...props} />;
};
