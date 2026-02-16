import { Suspense } from 'react';
import { CustomSpinner } from '../Spinner';
import { Outlet } from 'react-router-dom';

export const SuspenseLoader = () => {
  return (
    <Suspense fallback={<CustomSpinner />}>
      <Outlet />
    </Suspense>
  );
};
