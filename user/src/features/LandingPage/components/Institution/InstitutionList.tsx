import {
  Box,
  BoxProps,
  Button,
  Flex,
  HStack,
  ListItem,
  Spinner,
  Text,
  UnorderedList,
  VStack,
} from '@chakra-ui/react';
import { Location } from '@eduPlatform/assets/svg';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useNavigate } from 'react-router-dom';
import { useInstitutionList } from '../../hooks/query/useInstitution';
import { InstitutionCard } from './InstitutionCard';
import { Rating } from 'react-simple-star-rating';
import { Institutions } from '@eduPlatform/enum';
import { AffiliationIcon } from '@eduPlatform/assets/svg/AffiliationIcon';

export const InstitutionList = ({
  props,
  cardWidth,
  totalCount,
  isFeatured,
  type,
}: {
  props: BoxProps;
  cardWidth: string | number | object;
  totalCount: number;
  isFeatured: boolean;
  type: string;
}) => {
  const { data: institution_list, isLoading } = useInstitutionList({
    type,
    isFeatured,
  });
  const navigate = useNavigate();
  return (
    <VStack gap={4} width={'100%'}>
      <Flex justifyContent={'center'} width={'100%'} {...props} gap={4}>
        {isLoading ? (
          <Spinner />
        ) : !institution_list?.length ? (
          <NotFound />
        ) : (
          institution_list
            ?.slice(0, totalCount)
            .map(
              ({
                address,
                rating,
                courses,
                name,
                logo,
                id,
                cover_image,
                slug,
                universities,
              }) => (
                <InstitutionCard
                  slug={slug}
                  name={name}
                  key={id}
                  width={cardWidth}
                  bannerImage={!isFeatured ? imagePath(cover_image) : undefined}
                  logo={imagePath(logo)}
                  type={type}
                >
                  <VStack alignItems={'start'} width={'100%'}>
                    <HStack
                      justifyContent={'space-between'}
                      width={'100%'}
                      textStyle={'cardContent'}
                    >
                      <VStack alignItems={'start'}>
                        {!isFeatured && (
                          <Text
                            fontWeight={800}
                            color={'gray.700'}
                            noOfLines={2}
                          >
                            {name}
                          </Text>
                        )}
                        {type === Institutions.college && (
                          <Box display={'flex'} gap={2}>
                            <AffiliationIcon />
                            <Text>{universities?.join(', ')}</Text>
                          </Box>
                        )}
                        {type !== Institutions.university && (
                          <Box display={'flex'} gap={2}>
                            <Location />
                            <Text>{address}</Text>
                          </Box>
                        )}
                      </VStack>
                    </HStack>
                    <UnorderedList
                      display={'flex'}
                      gap={2}
                      m={0}
                      px={1}
                      color={'secondaryColor'}
                      textStyle={'cardContent'}
                      fontWeight={500}
                      flexWrap={'wrap'}
                    >
                      {courses?.slice(0, 5)?.map(
                        (course, index) =>
                          course && (
                            <ListItem
                              display={'flex'}
                              key={course + index}
                              alignItems={'center'}
                              gap={1}
                            >
                              <Box
                                width={'6px'}
                                height={'6px'}
                                rounded={'full'}
                                background={'secondaryColor'}
                                flexShrink={0}
                              ></Box>
                              <Text wordBreak={'break-all'} whiteSpace={'wrap'}>
                                {course}
                              </Text>
                            </ListItem>
                          ),
                      )}
                      {courses?.length > 5 && (
                        <ListItem
                          display={'flex'}
                          alignItems={'center'}
                          gap={2}
                        >
                          <Box
                            width={'6px'}
                            height={'6px'}
                            rounded={'full'}
                            background={'secondaryColor'}
                          ></Box>
                          <Text>More...</Text>
                        </ListItem>
                      )}
                    </UnorderedList>
                    <Flex>
                      <Rating
                        SVGstyle={{ display: 'inline-block' }}
                        allowFraction
                        initialValue={Math.round(Number(rating) * 100) / 100}
                        size={16}
                        readonly
                      />
                    </Flex>
                  </VStack>
                </InstitutionCard>
              ),
            )
        )}
      </Flex>

      <Button
        size={'lg'}
        variant={'outline'}
        onClick={() =>
          navigate(
            pathWithTrailingSlash(ROUTES.INSTITUTION.INSTITUTION_LIST, {
              entity_type: type,
            }),
          )
        }
      >
        Show More
      </Button>
    </VStack>
  );
};
