import { Avatar, Box, Image, Text, VStack } from '@chakra-ui/react';
import { CardProps } from './types';
import { LearnMoreButton } from '../Button/More';
import { colors } from '@eduPlatform/theme';
import { CollegeBanner } from '@eduPlatform/assets/images';

export const RoundedCards = ({
  width,
  bannerImageHeight,
  logo,
  bannerImage,
  isFullRounded,
  children,
  path,
  name,
}: CardProps) => {
  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      borderRadius={'md'}
      shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
      width={width}
      position={bannerImage ? 'relative' : 'unset'}
      background={'white'}
    >
      {bannerImage && (
        <Box
          px={isFullRounded ? 4 : 'none'}
          pt={isFullRounded ? 4 : 'none'}
          border={'none'}
        >
          <Image
            src={bannerImage}
            fallbackSrc={CollegeBanner}
            width={isFullRounded ? 'full' : 'full'}
            height={bannerImageHeight}
            objectFit={'cover'}
            borderRadius={'md'}
            borderTopRadius={'md'}
            border={'none'}
            borderBottomRadius={isFullRounded ? 'md' : 'none'}
          />
        </Box>
      )}
      {logo && (
        <Box
          display={'flex'}
          position={bannerImage ? 'absolute' : 'unset'}
          top={4}
          left={4}
          gap={4}
          alignItems={'center'}
          px={bannerImage ? 0 : 6}
          pt={bannerImage ? 0 : 4}
        >
          <Avatar
            name={name}
            src={logo}
            boxShadow={'lg'}
            width={{ base: 12, '2xl': 14 }}
            height={{ base: 12, '2xl': 14 }}
          />
          {!bannerImage && (
            <Text fontWeight={800} color={'gray.700'}>
              {name}
            </Text>
          )}
        </Box>
      )}
      <VStack
        p={bannerImage ? 4 : 6}
        gap={2}
        alignItems={'start'}
        justifyContent={'space-between'}
        height={'full'}
      >
        <Box display={'flex'} width={'100%'}>
          {children}
        </Box>
        <Box alignSelf={'end'}>
          {path && <LearnMoreButton path={path} title="Learn More" />}
        </Box>
      </VStack>
    </Box>
  );
};
