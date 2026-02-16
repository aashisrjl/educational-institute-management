import { Avatar, Box, Image, Text, VStack } from '@chakra-ui/react';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';
import { Institutions } from '@eduPlatform/enum';
import { useViewCountInstitutions } from '@eduPlatform/features/InstitutionProfile';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { generatePath, useNavigate } from 'react-router-dom';

export const InstitutionCard = ({
  width,
  logo,
  bannerImage,
  children,
  name,
  slug,
  type,
}: {
  width: string | number | object;
  bannerImage?: string;
  children: React.ReactNode;
  logo?: string;
  name?: string;
  slug: string;
  type: string;
}) => {
  const navigate = useNavigate();
  const { mutateAsync: updateViewCounts } = useViewCountInstitutions();

  const onClickFunction = async () => {
    await updateViewCounts({ entity_id: slug, entity_type: type });
    navigate(
      generatePath(
        type === Institutions.college
          ? ROUTES.INSTITUTION.COLLEGE_PROFILE
          : type === Institutions.university
            ? ROUTES.INSTITUTION.UNIVERSITY_PROFILE
            : ROUTES.INSTITUTION.SCHOOL_PROFILE,
        {
          entity_type: type,
          slug,
        },
      ),
    );
  };
  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      borderRadius={'md'}
      shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
      width={width}
      position={bannerImage ? 'relative' : 'unset'}
      background={'white'}
      cursor={'pointer'}
      onClick={onClickFunction}
    >
      {!!bannerImage && (
        <Box>
          <Image
            src={bannerImage}
            fallback={
              <Box
                display={'block'}
                width={'100%'}
                height={'160px'}
                borderTopRadius={'md'}
                background={'gray.300'}
              />
            }
            width={'full'}
            height={'160px'}
            objectFit={'cover'}
            borderTopRadius={'md'}
            borderBottomRadius={'none'}
          />
        </Box>
      )}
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
          <Text fontWeight={800} color={'gray.700'} noOfLines={2}>
            {name}
          </Text>
        )}
      </Box>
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
          <LearnMoreButton title="Learn More" />
        </Box>
      </VStack>
    </Box>
  );
};
