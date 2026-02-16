import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  CheckboxProps,
  Checkbox as ChakraCheckbox,
} from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";
import {
  RegisterOptions,
  FieldValues,
  Controller,
  Control,
  FieldPath,
} from "react-hook-form";

const Checkbox = <T extends FieldValues>({
  label,
  name,
  rules,
  isRequired,
  selectControl,
  color,
  ...rest
}: ICheckbox<T>) => {
  return (
    <Controller
      name={name}
      rules={rules}
      control={selectControl}
      render={({ field, fieldState: { error } }) => (
        <FormControl isInvalid={!!error} isRequired={isRequired} display="flex">
          <ChakraCheckbox
            {...field}
            isChecked={field.value}
            {...rest}
            size={"md"}
          />
          {label && (
            <FormLabel
              htmlFor={name}
              fontWeight={500}
              fontSize={"18px"}
              color={color ? color : ""}
              marginLeft={"10px"}
            >
              {label}
              {isRequired && (
                <span style={{ color: sikaai_colors.black }}>&nbsp;*</span>
              )}
            </FormLabel>
          )}
          {error && (
            <FormErrorMessage fontSize={"xs"}>
              {error?.message}
            </FormErrorMessage>
          )}
        </FormControl>
      )}
    />
  );
};

interface ICheckbox<TFieldValues extends FieldValues = FieldValues>
  extends CheckboxProps {
  label?: string;
  name: FieldPath<TFieldValues>;
  rules?: RegisterOptions;
  isRequired?: boolean;
  selectControl: Control<TFieldValues, unknown>;
  color?: string;
}

export default Checkbox;
