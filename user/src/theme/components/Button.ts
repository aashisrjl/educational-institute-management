import { defineStyleConfig } from '@chakra-ui/react';
import { colors } from '../colors';

export const Button = defineStyleConfig({
  // Styles for the base style
  baseStyle: {
    borderRadius: '8px',
    color: colors.white,
    fontWeight: '500',
    fontStyle: 'normal',
  },
  // Styles for the size variations
  sizes: {
    xs: {
      fontSize: '12px',
      px: '8px',
      py: '4x',
      lineHeight: '16px',
    },
    sm: {
      fontSize: '14px',
      px: '12px',
      py: '8px',
      lineHeight: '20px',
    },
    md: {
      fontSize: '14px',
      px: '16px',
      py: '10px',
      lineHeight: '24px',
    },
    lg: {
      fontSize: '14px',
      px: '20px',
      py: '12px',
      lineHeight: '28px',
    },
    xl: {
      fontSize: '18px',
      px: '24px',
      py: '16px',
      lineHeight: '32px',
    },
  },
  // Styles for the visual style variations
  variants: {
    primary: {
      background: colors.primary[500],
      paddingX: '30px',
      _hover: {
        background: colors.primary[600],
        _disabled: { background: colors.primary[500] },
      },
      //   _disabled: {
      //     background: '#DCE1E6',
      //     color: '#A0ABB7',
      //     _hover: { backgroundColor: '#DCE1E6 !important', boxShadow: 'none' },
      //   },
    },
    primary_light: {
      background: colors.primary[50],
      color: colors.primary[500],
    },
    primary_rounded: {
      _hover: {
        border: '1px solid',
        background: colors.primary[500],
        color: colors.white,
      },
      border: '1px solid',
      borderColor: colors.primary[500],
      color: colors.primary[500],
      paddingX: '30px',
      borderRadius: 16,
    },
    outline: {
      _hover: {
        border: '1px solid',
        background: colors.primary[500],
        color: colors.white,
      },
      _disabled: {},
      border: '1px solid',
      borderColor: colors.primary[500],
      color: colors.primary[500],
      paddingX: '30px',
    },
    solid: {
      _hover: {},
      _disabled: {},
      background: colors.primaryColor,
      color: colors.white,
    },
    ghost: {
      background: 'none',
      color: colors.primary[500],
      fontSize: '16px',
      _hover: {
        background: 'none',
      },
      _focus: {
        background: 'none',
      },
      _disabled: {},
    },
    secondary: {
      background: colors.secondary[50],
      color: colors.secondary[500],
      fontSize: '16px',
      _hover: {},
      _disabled: {},
    },
    rounded_secondary: {
      borderRadius: 'full',
      background: colors.secondary[500],
      color: colors.white,
      px: '16px',
      fontSize: '14px',
      _hover: {},
      _disabled: {},
    },
    rounded_white: {
      borderRadius: 'full',
      background: colors.white,
      color: colors.black,
      px: '16px',
      fontSize: '14px',
      _hover: {},
      _disabled: {},
    },
    light: {
      background: colors.gray[300],
      color: colors.primary[500],
    },
    cross: {
      background: 'none',
      width: '18px',
      height: '18px !important',
      _hover: {},
      _disabled: {},
      _focus: {},
    },

    light_red: {
      background: colors.error[50],
      color: colors.error[500],
    },
    dark_red: {
      background: colors.error[100],
      color: colors.error[500],
    },
    light_gray: {
      background: colors.gray[100],
      color: colors.gray[800],
    },
    error: {
      background: colors.error[500],
      color: colors.white,
      _hover: {
        background: colors.error[100],
        color: colors.error[500],
      },
      px: 8,
      fontSize: 'sm',
    },
    secondary_fill: {
      background: colors.secondary[500],
      paddingX: '30px',
      _hover: {
        background: colors.secondary[600],
        _disabled: { background: colors.secondary[500] },
      },
    },
    light_gray_outline: {
      borderColor: colors.gray[300],
      borderWidth: 1,
      color: colors.gray[500],
      _disabled: {
        borderColor: colors.gray[300],
        borderWidth: 1,
      },
    },
  },

  // The default `size` or `variant` values
  defaultProps: {
    size: 'md',
    variant: 'primary',
  },
});
