import { Avatar, HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import { Rating } from '@eduPlatform/components/Elements/Rating';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { Institutions } from '@eduPlatform/enum';
import { colors } from '@eduPlatform/theme';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useViewCountInstitutions } from '../hooks';
import { generatePath, useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useTopRated } from '../hooks/query/useTopRated';

export const ForumInstitutions = () => {
  const params = useParams();
  const type = params?.entity_type ?? Institutions.college;
  const { data: institutionList, isLoading } = useTopRated(type);
  const { mutateAsync: updateViewCounts } = useViewCountInstitutions();
  const navigate = useNavigate();
  const viewDetail = async (id: string) => {
    await updateViewCounts({
      entity_id: id,
      entity_type: type,
    });
    navigate(
      generatePath(
        type === Institutions.college
          ? ROUTES.INSTITUTION.COLLEGE_PROFILE
          : type === Institutions.university
            ? ROUTES.INSTITUTION.UNIVERSITY_PROFILE
            : ROUTES.INSTITUTION.SCHOOL_PROFILE,
        {
          type,
          slug: id,
        },
      ),
    );
  };

  return (
    <VStack
      display={{ base: 'none', xl: 'flex' }}
      width={72}
      alignItems={'start'}
      bg={'white'}
      gap={4}
      shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
      p={4}
      rounded={'xl'}
    >
      <Text fontSize={'lg'} fontWeight={'bold'}>
        Top rated {type}
      </Text>
      {isLoading ? (
        <Spinner />
      ) : !institutionList?.length ? (
        <NotFound />
      ) : (
        institutionList
          ?.slice(0, 5)
          ?.map(({ slug, name, id, logo, rating }) => (
            <HStack
              px={4}
              py={3}
              borderRadius={'md'}
              width={'100%'}
              alignItems={'start'}
              gap={4}
              borderWidth={1}
              textStyle={'cardContent'}
              key={id}
              cursor={'pointer'}
              onClick={() => viewDetail(slug)}
            >
              <Avatar
                src={imagePath(logo ?? '')}
                size={'sm'}
                boxShadow={`0px 4px 24px 0px ${colors.cardShadowColor}`}
              />
              <VStack alignItems={'start'}>
                <Text fontWeight={800} color={'gray.700'} noOfLines={1}>
                  {name}
                </Text>
                <HStack
                  width={'100%'}
                  justifyContent={'space-between'}
                  flexWrap={'wrap'}
                  gap={4}
                >
                  <HStack gap={3}>
                    <Rating
                      SVGstyle={{ display: 'inline-block' }}
                      allowFraction
                      initialValue={Math.round(Number(rating) * 100) / 100}
                      size={16}
                      readonly
                    />
                    <Text>{`(${rating})`}</Text>
                  </HStack>
                </HStack>
              </VStack>
            </HStack>
          ))
      )}
    </VStack>
  );
};
