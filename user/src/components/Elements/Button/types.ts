import { ButtonProps } from '@chakra-ui/react';

export type LearnMoreButtonProps = {
  path?: string;
  title: string;
  color?: string;
  buttonProps?: ButtonProps;
  isLeftTransition?: boolean;
  width?: number | string;
};
