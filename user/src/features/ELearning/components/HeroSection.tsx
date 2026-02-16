import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { HeroBanner } from '@eduPlatform/assets/images';
import { ArrowLeftPrimary } from '@eduPlatform/assets/svg';
import { BreadCrumb } from '@eduPlatform/components/Elements/Breadcrumb';
import { useNavigate } from 'react-router-dom';
import { DetailsType } from '../types';
import { Materials } from '@eduPlatform/enum';

const platformName = 'Saral Shikshya';

export const HeroSection = ({
  details,
  type,
}: {
  details: DetailsType;
  type: string;
}) => {
  const navigate = useNavigate();
  return (
    <VStack
      position={'relative'}
      width={'100%'}
      height={{ base: '60dvh', md: '54dvh', xl: '440px' }}
    >
      <Box
        display={'flex'}
        width={'100%'}
        height={'100%'}
        background={'gray.400'}
      >
        <Image
          src={HeroBanner}
          objectFit={'cover'}
          width={'100%'}
          height={'100%'}
        />
      </Box>
      <Button
        position={'absolute'}
        left={{ base: 10, md: 4 }}
        gap={1}
        fontSize={'sm'}
        fontWeight={700}
        height={8}
        px={2}
        top={{ base: 10, md: 3, lg: 4 }}
        zIndex={20}
        onClick={() => navigate(-1)}
        variant={'primary_light'}
      >
        <ArrowLeftPrimary width={15} />
        Go Back
      </Button>
      <VStack
        position={'absolute'}
        zIndex={1}
        pt={24}
        pb={10}
        px={{ base: 6, sm: 10, md: 24, lg: 28, xl: 32, '2xl': 56 }}
        color={'white'}
        width={'100%'}
        height={'100%'}
        justifyContent={'space-between'}
        alignItems={'start'}
      >
        <BreadCrumb
          breadcrumb={
            type === Materials.admissionTest
              ? ['E_LEARNING', 'ADMISSION_TEST']
              : ['E_LEARNING', 'COURSE']
          }
          breadcrumbText={details.name}
          breadCrumbProps={{ color: 'white' }}
          hideBackButton={true}
        />
        <VStack alignItems={'start'}>
          <HStack gap={1} fontSize={'sm'} fontWeight={800}>
            <Text textTransform={'uppercase'} color={'secondary.500'}>
              E-Learning
            </Text>
            <Text textTransform={'uppercase'}>by {platformName}</Text>
          </HStack>
          <Text
            fontSize={{ base: 'lg', md: '2xl', lg: '3xl' }}
            fontWeight={800}
          >
            {details?.name}
          </Text>
          <Button variant={'primary'} rounded={'sm'}>
            Explore Live Classes
          </Button>
        </VStack>
      </VStack>
    </VStack>
  );
};
