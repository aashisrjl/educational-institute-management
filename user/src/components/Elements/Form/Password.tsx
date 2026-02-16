import { FieldValues } from 'react-hook-form';
import { IconButton, useDisclosure } from '@chakra-ui/react';

import FormControl from './FormControl';
import { EyeCloseSVG, EyeOpenSVG } from '@eduPlatform/assets/svg';
import { InputProps } from './types';

export const Password = <TFieldValues extends FieldValues>(
  props: InputProps<TFieldValues>,
) => {
  const { isOpen, onToggle } = useDisclosure();

  return (
    <FormControl
      inputControl="input"
      {...props}
      type={isOpen ? 'text' : 'password'}
      paddingRight={'46px'}
      rightElement={
        <IconButton
          aria-label={isOpen ? 'Hide password button' : 'Show password button'}
          bg={'transparent'}
          onClick={onToggle}
          isDisabled={props.isDisabled}
          _focus={{}}
          _hover={{
            bg: 'transparent',
          }}
        >
          {isOpen ? (
            <EyeOpenSVG width={'50%'} />
          ) : (
            <EyeCloseSVG width={'50%'} />
          )}
        </IconButton>
      }
    />
  );
};
