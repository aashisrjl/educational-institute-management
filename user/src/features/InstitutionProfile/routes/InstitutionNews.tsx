import { Spinner, Text, VStack } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useParams } from 'react-router-dom';
import { NewsArticle } from '../components/NewsArticle';
import { useNewsAndArticle } from '../hooks/query/useNewsArticle';
import { InstitutionParamsType } from '../types';

export const InstitutionNews = () => {
  const { entity_type, slug } = useParams<InstitutionParamsType>();
  const { data: newsAndArticle, isLoading } = useNewsAndArticle(
    slug ?? '',
    entity_type ?? '',
  );
  return (
    <AppLayout breadcrumb={['NEWS_AND_ARTICLE']}>
      <VStack width={'100%'} alignItems={'start'}>
        <Text fontSize={'xl'} fontWeight={800}>
          News and Articles
        </Text>
        {isLoading ? (
          <Spinner alignSelf={'center'} />
        ) : !newsAndArticle?.length ? (
          <NotFound message="No news and articles data available" />
        ) : (
          <NewsArticle
            articleData={newsAndArticle ?? []}
            isNotExpandable={true}
          />
        )}
      </VStack>
    </AppLayout>
  );
};
