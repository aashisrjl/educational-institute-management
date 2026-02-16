import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { Forums } from '../components/Forums';
import { useEffect } from 'react';
import { useForumStore } from '../store/useForumStore';

export const MyDoubts = () => {
  const { resetState } = useForumStore();

  useEffect(() => {
    resetState();
  }, []);

  return (
    <AppLayout breadcrumb={['MY_DOUBTS']}>
      <Forums isMyDoubts={true} />
    </AppLayout>
  );
};
