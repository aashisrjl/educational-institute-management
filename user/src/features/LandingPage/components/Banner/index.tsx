import { Box, Flex, HStack, Text, VStack } from '@chakra-ui/react';
import { Education } from '@eduPlatform/assets/svg';
import { LogoBadge } from '@eduPlatform/components/Elements/Navbar/LogoBadge';
import { PopularSearch } from './PopularSearch';
import { SearchBar } from './SearchBar';
import { Imagecarousel } from './Slider';

const bannerTitle = ['Pathway to Educational', 'Excellence'];
const subtitle =
  'Explore Diverse Academic Opportunities: Colleges, Courses, and Examinations';

export const LandingPageBanner = () => {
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
          <Box
            alignSelf={'end'}
            position={'absolute'}
            top={{ base: '-22%', lg: '-14%' }}
            right={0}
            width={{ base: 4, md: 5, lg: 8, '2xl': 9 }}
          >
            <Education width={'100%'} height={'100%'} />
          </Box>
        </Flex>
        <VStack gap={4} width={'100%'} alignItems={'center'}>
          <Flex width={{ base: '100%', xl: '70%' }} direction={'column'}>
            <SearchBar />
          </Flex>
          <PopularSearch />
        </VStack>
      </VStack>
    </Flex>
  );
};
