import { Box } from '@chakra-ui/react';
import { NavBar } from '../Navbar';
import { Footer } from '../Footer';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box
      display={'flex'}
      maxW={'100%'}
      position={'relative'}
      flexDirection={'column'}
    >
      <Box>
        <NavBar />
      </Box>
      <Box display={'flex'} width={'100%'}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
};
