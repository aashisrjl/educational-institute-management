import { Button, Flex, HStack, Text, VStack } from '@chakra-ui/react';
import { LogoBadge } from '@eduPlatform/components/Elements/Navbar/LogoBadge';
import { SearchBar } from './SearchBar';
import { Imagecarousel } from './Slider';

const bannerTitle = ['Welcome to', 'Learning World'];
const subtitle =
  "Dive into the world of knowledge with us at Saral Pathshala E-Learning Platform. Let's learn and achieve together.";

export const ELearningPageBanner = () => {
  return (
    <Flex width={'100%'} justifyContent={'center'} alignItems={'center'}>
      <LogoBadge position={'absolute'} />
      <Imagecarousel />
      <VStack
        position={'absolute'}
        width={{ base: '90%', md: '90%', xl: '100%' }}
        zIndex={10}
        gap={{ base: 4, xl: 9 }}
      >
        <Flex position={'relative'}>
          <VStack gap={0}>
            <HStack
              fontSize={{ base: 'lg', md: '2xl', lg: '42px', '2xl': '5xl' }}
              fontWeight={500}
              px={{ base: 2, md: 4, lg: 6 }}
              py={0}
              flexWrap={'wrap'}
            >
              <Text color={'white'}>{bannerTitle[0]}</Text>
              <Text color={'secondary.400'}>{bannerTitle[1]}</Text>
            </HStack>
            <Text
              color={'white'}
              textAlign={'center'}
              fontSize={{ base: 'xs', md: 'sm', lg: 'md', '2xl': 'lg' }}
            >
              {subtitle}
            </Text>
          </VStack>
        </Flex>
        <VStack gap={4} width={'100%'} alignItems={'center'}>
          <Flex width={{ base: '100%', xl: '70%' }} direction={'column'}>
            <SearchBar />
          </Flex>
          <Flex
            display={'flex'}
            width={{ base: '100%', xl: '70%' }}
            justifyContent={'center'}
          >
            <Flex
              fontWeight={500}
              overflowX={'scroll'}
              gap={4}
              sx={{
                '&::-webkit-scrollbar': {
                  display: 'none',
                },
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
                '&::-ms-scrollbar': {
                  display: 'none',
                },
              }}
            >
              <Button
                variant={'rounded_secondary'}
                flexShrink={0}
                size={{ base: 'xs', sm: 'sm' }}
              >
                Popular Search :
              </Button>
            </Flex>
          </Flex>
        </VStack>
      </VStack>
    </Flex>
  );
};
