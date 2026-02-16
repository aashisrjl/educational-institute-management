import {
  Avatar,
  Box,
  Button,
  HStack,
  Image,
  Text,
  VStack,
} from '@chakra-ui/react';
import { DashboardBanner } from '@eduPlatform/assets/images';
import { Bookmarks } from '@eduPlatform/assets/svg';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { Gender } from '@eduPlatform/enum';
import { useGetEducationLevel } from '@eduPlatform/features/Auth';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { EditProfile } from '../components/EditProfile';
import { ExamSection } from '../components/ExamSection';
import { ProfileDetails } from '../components/ProfileDetails';
import { useViewProfileQuery } from '../hooks/query/useProfileQuery';
import editProfileSchema from '../schema/edit_profile';

export const Profile = () => {
  const { data: personalDetailData } = useViewProfileQuery();
  const { data: education } = useGetEducationLevel(
    personalDetailData?.user_education,
  );
  const user_data = {
    name: personalDetailData?.full_name,
    id: personalDetailData?.registration_number,
    profile_picture: imagePath(personalDetailData?.profile_picture ?? ''),
    gender: Object.entries(Gender).find(
      ([, value]) => value === personalDetailData?.gender,
    ),
  };

  const navigate = useNavigate();

  return (
    <AppLayout
      breadcrumb={['PROFILE']}
      onClickBackButton={() => navigate(ROUTES.LANDING)}
      hideBackButton
    >
      <VStack width={'100%'} position={'relative'} alignItems={'start'}>
        <Box
          position={'relative'}
          display={'flex'}
          width={'100%'}
          overflow={'hidden'}
          borderRadius={'24px'}
        >
          <Box
            w={32}
            h={8}
            background={'roundedBoxColor'}
            opacity={0.6}
            rounded={'full'}
            left={'-2%'}
            position={'absolute'}
            top={0}
            zIndex={1}
          />
          <Box
            w={32}
            h={8}
            background={'roundedBoxColor'}
            opacity={0.6}
            rounded={'full'}
            left={'5.5%'}
            position={'absolute'}
            top={'14%'}
            zIndex={1}
          />
          <Image src={DashboardBanner} width={'100%'} height={'130px'} />

          <Box
            w={32}
            h={8}
            background={'roundedBoxColor'}
            opacity={0.6}
            rounded={'full'}
            right={'-2%'}
            position={'absolute'}
            bottom={'-3%'}
            zIndex={1}
          />
          <Box
            w={32}
            h={8}
            background={'roundedBoxColor'}
            opacity={0.6}
            rounded={'full'}
            right={'5%'}
            position={'absolute'}
            bottom={'13%'}
            zIndex={1}
          />
        </Box>
        <Box
          display={'flex'}
          position={'absolute'}
          top={{ base: '34%', md: '26%', lg: '28%' }}
          left={{ base: 5, lg: 10 }}
          alignItems={{ base: 'start', lg: 'center' }}
          gap={5}
        >
          <Avatar
            name={user_data.name}
            size={{ base: 'xl', md: '2xl' }}
            src={user_data.profile_picture}
          />
          {user_data.name && (
            <Text
              pt={{ base: 5, lg: 0 }}
              fontSize={'xl'}
              color={'white'}
              fontWeight={700}
            >
              {user_data.name}
            </Text>
          )}
        </Box>
        <HStack
          justifyContent={'space-between'}
          alignItems={'start'}
          width={'100%'}
          pl={{ base: 5, lg: '188px' }}
          pt={{ base: 10, md: 16, lg: 0 }}
        >
          <Box
            px={6}
            py={2}
            background={'secondary.100'}
            rounded={'full'}
            fontWeight={600}
            color={'secondaryColor'}
            fontSize={{ base: 'sm', md: 'md' }}
          >
            Saral ID: {user_data.id}
          </Box>
          <HStack>
            <Button
              variant={'outline'}
              px={{ base: 2, md: 4 }}
              gap={2}
              _hover={{ background: 'primary.200' }}
              onClick={() =>
                navigate(ROUTES.PROTECTED.generateFullPath('BOOKMARK'))
              }
            >
              <Bookmarks />
              <Text display={{ base: 'none', md: 'flex' }}>Bookmarks</Text>
            </Button>
            <EditProfile
              userPersonalData={
                {
                  ...personalDetailData,
                  previous_institution:
                    personalDetailData?.previous_institution ?? '',
                  middle_name: personalDetailData?.middle_name ?? '',
                  education_level: String(personalDetailData?.education_level),
                  user_education: String(personalDetailData?.user_education),
                } as unknown as z.infer<typeof editProfileSchema>
              }
            />
          </HStack>
        </HStack>
      </VStack>
      <HStack
        width={'100%'}
        gap={10}
        alignItems={'start'}
        flexDirection={{ base: 'column', xl: 'row' }}
      >
        <VStack gap={8} flex={{ xl: '30%' }} width={'100%'}>
          {personalDetailData && (
            <ProfileDetails
              personalDetailData={{
                ...personalDetailData,
                gender: user_data.gender ? user_data.gender[0] : '',
                user_education: education?.name,
              }}
            />
          )}
        </VStack>
        <ExamSection />
      </HStack>
    </AppLayout>
  );
};
