import {
  Button,
  SimpleGrid,
  Text,
  VStack,
  useDisclosure,
} from '@chakra-ui/react';
import {
  AcademicIcon,
  AccomodationIcon,
  FacultyIcon,
  InfrastructureIcon,
  PlacementIcon,
  SocialLifeIcon,
} from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme/colors';
import { useNavigate, useParams } from 'react-router-dom';
import { useRatingForm } from '../hooks/form/useRatingForm';
import { CategoryAverageType, InstitutionParamsType } from '../types';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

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

export const RateCollege = () => {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const { slug } = useParams<InstitutionParamsType>();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const { ratingMethods, onSubmit, isPending } = useRatingForm({
    slug: slug ?? '',
    entityType: entity_type ?? '',
  });

  const onPostRating = async (data: CategoryAverageType) => {
    await onSubmit(data);
    ratingMethods.reset();
    onClose();
  };

  const { data: isAuthenticated } = useIsAuthentication();
  const navigate = useNavigate();

  return (
    <ModalComponent
      modalProps={{ size: { base: 'xs', sm: 'md', md: 'xl', lg: '3xl' } }}
      isOpen={isOpen}
      onClose={onClose}
      onOpen={
        isAuthenticated
          ? onOpen
          : () => navigate(ROUTES.PUBLIC.generateFullPath('LOGIN'))
      }
      hasFooter={false}
      hasCrossButton={true}
      buttonText="Rate Us"
      displayAlwaysText={true}
    >
      <VStack
        gap={4}
        pt={4}
        pb={8}
        as={'form'}
        onSubmit={ratingMethods.handleSubmit(onPostRating)}
      >
        <Text
          textAlign={'center'}
          fontSize={{ base: 'xl', lg: '24px' }}
          fontWeight={800}
        >
          Rate your Experience!
        </Text>
        <SimpleGrid
          columns={{ base: 1, sm: 2, lg: 3 }}
          gap={4}
          width={'100%'}
          flexWrap={{ base: 'wrap', xl: 'nowrap' }}
        >
          {ratingBadge.map(({ icon, iconBackgroundColor, title, key }) => (
            <VStack
              flex={1}
              key={key}
              p={6}
              width={'100%'}
              boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
              borderRadius={8}
              gap={1}
              fontWeight={500}
            >
              <VStack gap={{ base: 2, '2xl': 3 }}>
                <VStack p={5} background={iconBackgroundColor} rounded={'full'}>
                  {icon}
                </VStack>
                <Text wordBreak={'keep-all'} whiteSpace={'nowrap'}>
                  {title}
                </Text>
                <Text fontSize={'xs'} color={'gray.600'} fontWeight={400}>
                  Rate your experience
                </Text>
              </VStack>
              <FormControl
                inputControl="rating"
                size={20}
                name={key as keyof CategoryAverageType}
                control={ratingMethods.control}
              />
            </VStack>
          ))}
        </SimpleGrid>
        <Button alignSelf={'end'} px={2} type="submit" isLoading={isPending}>
          Post Rating
        </Button>
      </VStack>
    </ModalComponent>
  );
};
