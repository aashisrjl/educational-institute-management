import { Spinner, Text, VStack } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useParams } from 'react-router-dom';
import { CollegeGallery } from '../components/CollegeGallery';
import { useGalleryQuery } from '../hooks/query/useGalleryQuery';
import { InstitutionParamsType } from '../types';

export const InstitutionGallery = () => {
  const { entity_type, slug } = useParams<InstitutionParamsType>();

  const { data: galleryData, isLoading } = useGalleryQuery(
    slug ?? '',
    entity_type ?? '',
  );
  return (
    <AppLayout breadcrumb={['GALLERY']}>
      <VStack width={'100%'}>
        <Text fontSize={'xl'} fontWeight={800} alignSelf={'start'}>
          Gallery
        </Text>
        {isLoading ? (
          <Spinner alignSelf={'center'} />
        ) : !galleryData?.length ? (
          <NotFound message="No gallery data available" />
        ) : (
          <CollegeGallery
            galleryData={galleryData ?? []}
            isNotExpandable={true}
          />
        )}
      </VStack>
    </AppLayout>
  );
};
