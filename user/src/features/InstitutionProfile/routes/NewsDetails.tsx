import { Box, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { CalendarIcon } from '@eduPlatform/assets/svg';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NormalSkeleton } from '@eduPlatform/components/Elements/Skeleton';
import { colors } from '@eduPlatform/theme';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { format } from 'date-fns';
import { useParams } from 'react-router-dom';
import { useNewsDetails } from '../hooks/query/useNewsArticle';
import { InstitutionParamsType } from '../types';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';

export const NewsDetails = () => {
  const { id } = useParams<InstitutionParamsType>();
  const { data: newsDetails, isLoading } = useNewsDetails(Number(id));
  return (
    <AppLayout breadcrumb={['NEWS_AND_ARTICLE']}>
      <VStack width={'100%'} alignItems={'start'}>
        <Text fontSize={'xl'} fontWeight={800}>
          News and Articles
        </Text>
        <VStack pt={8} width={'100%'} gap={4}>
          <HStack width={'100%'} justifyContent={'space-between'}>
            {isLoading ? (
              <NormalSkeleton
                width={'100%'}
                height={'24px'}
                skeletonLength={1}
                borderRadius={0}
                isLoaded={!isLoading}
              />
            ) : (
              <Text fontSize={'lg'} fontWeight={700}>
                {newsDetails?.title}
              </Text>
            )}
            <HStack fontSize={'sm'}>
              <CalendarIcon color={colors.secondary[500]} />{' '}
              {!isLoading && (
                <Text color={'secondary.500'}>
                  {format(newsDetails?.date ?? '', 'EEEE, MMMM dd, yyyy')}
                </Text>
              )}
            </HStack>
          </HStack>
          {isLoading ? (
            <NormalSkeleton
              width={'100%'}
              height={'60dvh'}
              borderRadius={'16px'}
              skeletonLength={1}
              isLoaded={false}
            />
          ) : (
            <Image
              src={imagePath(newsDetails?.images ?? '')}
              background={'gray.50'}
              borderRadius={'16px'}
              height={'60dvh'}
              width={'100%'}
              loading="lazy"
            />
          )}
          <Box
            alignSelf={'start'}
            textAlign={'justify'}
            whiteSpace={'pre-line'}
          >
            <PreviewMathText text={newsDetails?.description ?? ''} />
          </Box>
        </VStack>
      </VStack>
    </AppLayout>
  );
};
