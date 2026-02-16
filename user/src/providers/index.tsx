import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { ChakraProvider } from '@chakra-ui/react';
import { QueryClientProvider } from '@tanstack/react-query';

import { QueryProvider } from './ReactQueryProvider';
import { ErrorPage } from '@eduPlatform/components/ErrorPage';
import { ThemeProvider } from './ThemeProvide';

const GlobalProvider = ({ children }: ProviderTypes) => {
  return (
    <ChakraProvider theme={ThemeProvider}>
      <ErrorBoundary FallbackComponent={ErrorPage}>
        <QueryClientProvider client={QueryProvider}>
          <HelmetProvider>
            <Toaster position="bottom-right" />
            <BrowserRouter>{children}</BrowserRouter>
          </HelmetProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </ChakraProvider>
  );
};

export { GlobalProvider };

type ProviderTypes = {
  children: React.ReactNode;
};
