import { HStack, SimpleGrid, Skeleton, VStack } from '@chakra-ui/react';

export const ExamSkeleton = ({
  isLoaded,
  skeletonLength,
}: {
  isLoaded: boolean;
  skeletonLength: number;
}) => {
  return (
    <>
      <VStack gap={6} width={'100%'}>
        {Array.from({ length: skeletonLength }, (_, index) => (
          <VStack
            width={'100%'}
            alignItems={'start'}
            background={'gray.50'}
            borderRadius={'24px'}
            px={10}
            py={10}
            key={index}
          >
            <HStack
              justifyContent={'space-between'}
              width={'100%'}
              flexDirection={{ base: 'column', lg: 'row' }}
              alignItems={{ base: 'start', lg: 'center' }}
            >
              <Skeleton key={index} isLoaded={isLoaded} fontSize={'sm'}>
                Question Text
              </Skeleton>
              <HStack
                justifyContent={'space-between'}
                flexDirection={{ base: 'column', lg: 'row' }}
                alignItems={{ base: 'start', lg: 'center' }}
                gap={1}
              >
                <Skeleton
                  rounded={'full'}
                  paddingX={5}
                  paddingY={1}
                  fontSize={'sm'}
                >
                  Mark Question
                </Skeleton>
                <Skeleton rounded={'full'} width={'40px'} height={'40px'} />
              </HStack>
            </HStack>
            <SimpleGrid rowGap={4} columns={{ base: 1, lg: 2 }} gap={16}>
              <Skeleton w={'200px'} h={'14px'} />
              <Skeleton w={'200px'} h={'14px'} />
              <Skeleton w={'200px'} h={'14px'} />
              <Skeleton w={'200px'} h={'14px'} />
            </SimpleGrid>
          </VStack>
        ))}
      </VStack>
    </>
  );
};
