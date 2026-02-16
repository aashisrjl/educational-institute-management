import {
  Box,
  Flex,
  Grid,
  GridItem,
  HStack,
  Progress,
  Text,
  VStack,
} from '@chakra-ui/react';
import {
  AcademicIcon,
  AccomodationIcon,
  FacultyIcon,
  InfrastructureIcon,
  PlacementIcon,
  SocialLifeIcon,
  StarIconFilled,
} from '@eduPlatform/assets/svg';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { Rating } from '@eduPlatform/components/Elements/Rating';
import { colors } from '@eduPlatform/theme';
import { useParams } from 'react-router-dom';
import {
  InstitutionParamsType,
  RatingType,
  SectionHeaderContentType,
} from '../types';
import { RateCollege } from './RateCollege';
import React from 'react';

const ratingBadge = [
  {
    icon: <AcademicIcon color={colors.successColor} />,
    iconBackgroundColor: 'success.50',
    title: 'Academic',
    key: 'academic_rating',
  },
  {
    icon: <SocialLifeIcon color={colors.primaryColor} />,
    iconBackgroundColor: 'primary.50',
    title: 'Social Life',
    key: 'social_life',
  },
  {
    icon: <InfrastructureIcon color={colors.secondaryColor} />,
    iconBackgroundColor: 'secondary.50',
    title: 'Infrastructure',
    key: 'infrastructure',
  },
  {
    icon: <AccomodationIcon color={colors.errorColor} />,
    iconBackgroundColor: 'error.50',
    title: 'Accomdation',
    key: 'accommodation',
  },
  {
    icon: <PlacementIcon color={colors.infoColor} />,
    iconBackgroundColor: 'info.50',
    title: 'Placement',
    key: 'placement',
  },
  {
    icon: <FacultyIcon color={colors.purpleColor} />,
    iconBackgroundColor: 'purpleLight',
    title: 'Faculty',
    key: 'faculty',
  },
];

export const RatingSection = ({
  reviews,
  siteHeaderContent,
}: {
  reviews: RatingType;
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const { entity_type } = useParams<InstitutionParamsType>();
  return (
    <VStack width={'100%'} py={{ base: 8, lg: 20 }} gap={6}>
      <Grid
        templateColumns={{ md: '1fr auto' }}
        alignItems="center"
        justifyItems="center"
        width={'100%'}
        gap={4}
      >
        <GridItem justifySelf="center">
          <SectionHead
            header="REVIEWS"
            title={siteHeaderContent?.site_title}
            caption={siteHeaderContent?.site_content}
          />
        </GridItem>
        <RateCollege />
      </Grid>

      <Grid
        templateColumns={{ base: 'repeat(1, 4fr)', md: 'repeat(5, 1fr)' }}
        gap={{ md: 6 }}
        rowGap={{ base: 6, md: 0 }}
        mt={4}
        width={'100%'}
      >
        <Flex
          w="100%"
          justifyContent={'center'}
          alignItems={'center'}
          bg="lightBlue"
          flexDirection={'column'}
          p={8}
          py={12}
          borderRadius={'xl'}
        >
          <Text fontWeight={'700'} fontSize="4xl">
            {Math.round(reviews?.overall_average * 100) / 100}
          </Text>
          <Rating readonly initialValue={reviews?.overall_average} size={20} />
          <Text textAlign={'center'} textTransform={'capitalize'}>
            {entity_type} Rating
          </Text>
        </Flex>
        <GridItem
          as={Grid}
          flexDirection={'column-reverse'}
          columnGap={{ base: 2, lg: 14 }}
          colSpan={4}
          rowGap={1}
          bg={'lightBlue'}
          borderRadius={'xl'}
          p={7}
          templateColumns={'1fr auto auto'}
        >
          {reviews &&
            Object.keys(reviews?.percentage_average).map((key) => (
              <React.Fragment key={key}>
                <Box maxW={'100%'} flex={1} alignSelf={'center'}>
                  <Progress
                    size={'sm'}
                    borderRadius={'10px'}
                    value={
                      reviews?.percentage_average[
                        key as keyof typeof reviews.percentage_average
                      ] ?? 0
                    }
                    backgroundColor={colors.secondary[100]}
                  />
                </Box>
                <Rating readonly initialValue={Number(key)} size={20} />
                <Text>
                  {Math.round(
                    reviews?.percentage_average[
                      key as keyof typeof reviews.percentage_average
                    ],
                  ) ?? 0}
                  %
                </Text>
              </React.Fragment>
            ))}
        </GridItem>
      </Grid>
      <HStack gap={4} width={'100%'} flexWrap={{ base: 'wrap', xl: 'nowrap' }}>
        {ratingBadge.map(({ icon, iconBackgroundColor, title, key }) => (
          <VStack
            flex={1}
            key={key}
            p={6}
            width={'100%'}
            boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
            borderRadius={8}
            gap={{ base: 2, '2xl': 3 }}
            fontWeight={500}
          >
            <VStack p={5} background={iconBackgroundColor} rounded={'full'}>
              {icon}
            </VStack>
            <Text wordBreak={'keep-all'} whiteSpace={'nowrap'}>
              {title}
            </Text>
            <HStack>
              <Text fontSize={'sm'} color={'gray.500'}>
                {reviews?.category_averages[
                  key as keyof typeof reviews.category_averages
                ] ?? 0}
              </Text>
              <StarIconFilled color={colors.yellowColor} />
            </HStack>
          </VStack>
        ))}
      </HStack>
    </VStack>
  );
};
