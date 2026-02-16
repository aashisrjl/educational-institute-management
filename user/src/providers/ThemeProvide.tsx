import { extendTheme } from '@chakra-ui/react';
import { Button, colors, fonts, text } from '@eduPlatform/theme';

const ThemeProvider = extendTheme({
  fonts,
  colors,
  textStyles: text,
  components: {
    Button,
  },
});
export { ThemeProvider };
