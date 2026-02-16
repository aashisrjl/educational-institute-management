import {
  Box,
  Flex,
  HStack,
  Text,
  VStack,
  useBreakpointValue,
} from '@chakra-ui/react';
import { RoundedCards } from '@eduPlatform/components/Elements/Cards/RoundedCards';
import { studyMaterials } from '../../constants';
import { SubMenuItem } from '@eduPlatform/components/Elements/SubMenu/SubMenuItem';

const title = 'Study Materials';
const subtitle =
  'Accessible Learning: Browse Our Extensive Collection of Study Resources';

export const StudyMaterials = () => {
  const totalMaterialsCount =
    useBreakpointValue({ base: 1, md: 2, lg: 3, xl: 4, '2xl': 4 }) || 0;
  const materialsData = studyMaterials.filter(
    (_, index) => index < totalMaterialsCount,
  );
  const width =
    useBreakpointValue({
      base: '100%',
      sm: '400px',
      md: '510px',
      lg: 'unset',
    }) || '0';

  const courses = ['Bsc CSIT', 'BIT', 'BBA', 'BBS', 'BBM', 'BHM', 'BTTM'];

  return (
    <VStack
      px={{ base: 10, sm: 20, md: 32, lg: 28, xl: 32, '2xl': 56 }}
      gap={8}
      py={'90px'}
      background={'lightBlue'}
      width={'100%'}
    >
      <HStack
        justifyContent={{ base: 'center', '2xl': 'space-between' }}
        width={'100%'}
        alignItems={{ base: 'center', '2xl': 'end' }}
        flexDirection={{ base: 'column', '2xl': 'row' }}
        gap={4}
      >
        <VStack alignItems={{ base: 'center', '2xl': 'start' }}>
          <Text textStyle={'sectionHeading'}>{title}</Text>
          <Text textAlign={'center'}>{subtitle}</Text>
        </VStack>
        <SubMenuItem
          menuData={courses}
          width={width}
          scrollable={false}
          background={'white'}
          color={'gray.500'}
        />
      </HStack>
      <Flex justifyContent={'center'} width={'100%'} gap={{ md: 4 }}>
        {materialsData?.map(({ bannerImage, subject, description }, index) => (
          <RoundedCards
            key={index}
            bannerImageHeight={'160px'}
            width={{
              base: '100%',
              sm: '400px',
              md: '250px',
              lg: '250px',
              xl: '250px',
              '2xl': '330px',
            }}
            bannerImage={bannerImage}
            path="/"
          >
            <Box display={'flex'} gap={2} flexDirection={'column'}>
              <Text color={'gray.700'} fontWeight={'bold'}>
                {subject}
              </Text>
              <Text textStyle={'cardContent'}>{description}</Text>
            </Box>
          </RoundedCards>
        ))}
      </Flex>
    </VStack>
  );
};
