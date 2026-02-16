import {
  Card,
  CardBody,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { CashIcon } from '@eduPlatform/assets/svg';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { Link, generatePath, useNavigate, useParams } from 'react-router-dom';
import {
  CourseFeeType,
  InstitutionParamsType,
  SectionHeaderContentType,
} from '../types';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

export const CourseByCateogry = ({
  courseFees,
  isNotExpandable,
  siteHeaderContent,
}: {
  courseFees: CourseFeeType[];
  isNotExpandable: boolean;
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const navigate = useNavigate();
  const { slug } = useParams<InstitutionParamsType>();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  return (
    <VStack width={'100%'} py={{ base: 8, lg: 20 }} gap={6}>
      <SectionHead
        caption={siteHeaderContent?.site_content}
        title={siteHeaderContent?.site_title}
        header="COURSES AND FEES"
      />
      {!courseFees?.length ? (
        <NotFound />
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} mt={8}>
          {courseFees.map(
            ({
              course_name,
              course_fee,
              id,
              course_description,
              course_slug,
            }) => (
              <Card
                key={id}
                direction={{ base: 'column', sm: 'row' }}
                overflow="hidden"
                variant="outline"
                p={6}
                border={0}
                borderRadius={'10px'}
                background={isNotExpandable ? 'lightBlue' : 'white'}
              >
                <CardBody
                  as={Flex}
                  flexDirection={'column'}
                  justifyContent={'center'}
                  gap={2}
                >
                  <Heading
                    size={{ base: 'md', '2xl': 'lg' }}
                    wordBreak={'break-word'}
                  >
                    {course_name}
                  </Heading>
                  <Flex gap={3} mt={2} alignItems={'center'}>
                    <CashIcon color={colors.secondary[500]} />
                    {course_fee && (
                      <Text color={colors.secondary[500]}>
                        Fee: Rs. {course_fee}
                      </Text>
                    )}
                  </Flex>
                  <Text
                    fontWeight={'light'}
                    color={colors.gray[600]}
                    noOfLines={2}
                    fontSize={{ base: 'sm', '2xl': 'md' }}
                    textAlign={'justify'}
                    wordBreak={'break-word'}
                  >
                    {course_description}
                  </Text>

                  <LearnMoreButton
                    title="Learn More"
                    isLeftTransition
                    buttonProps={{
                      onClick: () =>
                        navigate({
                          pathname: generatePath(ROUTES.INSTITUTION.COURSE, {
                            slug: course_slug,
                          }),
                        }),
                    }}
                  />
                </CardBody>
              </Card>
            ),
          )}
        </SimpleGrid>
      )}
      {!isNotExpandable && courseFees?.length > 2 && (
        <Flex
          as={Link}
          textDecoration={'underline'}
          justifyContent={'center'}
          mt={4}
          fontSize={'sm'}
          color={'primaryColor'}
          to={{
            pathname: generatePath(
              ROUTES.INSTITUTION.generateFullPath('COURSES'),
              { entity_type: entity_type, slug },
            ),
          }}
        >
          View All Courses
        </Flex>
      )}
    </VStack>
  );
};
