import { FieldValues, useController } from 'react-hook-form';
import { Rating } from '../Rating';
import { FormWrapper } from './FormWrapper';
import { RatingInputProps } from './types';

export const RatingInput = <TFieldValues extends FieldValues>({
  name,
  control,
  label,
  required,
  ...rest
}: RatingInputProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const { onChange, value } = field;
  return (
    <FormWrapper name={name} label={label} error={error} required={required}>
      <Rating
        {...rest}
        readonly={false}
        handleRating={onChange}
        initialValue={value}
      />
    </FormWrapper>
  );
};
