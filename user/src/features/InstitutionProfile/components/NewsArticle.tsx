import {
  Badge,
  Box,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Flex,
  SimpleGrid,
  Text,
} from '@chakra-ui/react';
import { CalendarIcon } from '@eduPlatform/assets/svg';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { format } from 'date-fns';
import { Link, generatePath, useNavigate, useParams } from 'react-router-dom';
import {
  InstitutionParamsType,
  NewsArticleType,
  SectionHeaderContentType,
} from '../types';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';
import { removeHtml } from '@eduPlatform/utility/removeHTML';

export const NewsArticle = ({
  isNotExpandable,
  articleData,
  siteHeaderContent,
}: {
  articleData: NewsArticleType[];
  isNotExpandable?: boolean;
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const { slug } = useParams<InstitutionParamsType>();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const navigate = useNavigate();
  return (
    <Box width={'100%'} py={{ base: 8, lg: 20 }}>
      <SectionHead
        header="NEWS AND ARTICLES"
        title={siteHeaderContent?.site_title}
        caption={siteHeaderContent?.site_content}
      />
      {!articleData?.length ? (
        <NotFound />
      ) : (
        <SimpleGrid columns={[1, 2, null, 3]} gap={5} mt={8}>
          {articleData?.map(({ title, description, date, id, type }) => (
            <Card
              key={id}
              backgroundColor={'gray.50'}
              shadow={'none'}
              cursor={'pointer'}
              onClick={() =>
                navigate({
                  pathname: generatePath(
                    ROUTES.INSTITUTION.generateFullPath('NEWS_DETAILS'),
                    { entity_type, id },
                  ),
                })
              }
            >
              <CardHeader pb={0}>
                <Badge
                  textTransform={'capitalize'}
                  backgroundColor={colors.primary[50]}
                  color={colors.primary[500]}
                  px={2}
                  py={1}
                >
                  {type}
                </Badge>
              </CardHeader>
              <CardBody pt={2}>
                <Text
                  fontSize={'lg'}
                  fontWeight={'bold'}
                  wordBreak={'break-word'}
                >
                  {title}
                </Text>
                <Text
                  fontWeight={'light'}
                  color={colors.gray[600]}
                  noOfLines={2}
                  fontSize={{ base: 'sm', '2xl': 'md' }}
                  textAlign={'justify'}
                  wordBreak={'break-word'}
                >
                  {removeHtml(description)}
                </Text>
              </CardBody>
              <CardFooter pt={0} fontSize={'sm'} gap={2}>
                <CalendarIcon color={colors.secondary[500]} />{' '}
                <Text color={colors.secondary[500]}>
                  {format(date, 'EEEE, MMMM dd, yyyy')}
                </Text>
              </CardFooter>
            </Card>
          ))}
        </SimpleGrid>
      )}
      {!isNotExpandable && articleData?.length > 2 && (
        <Flex
          as={Link}
          textDecoration={'underline'}
          justifyContent={'center'}
          mt={4}
          fontSize={'sm'}
          color={colors.primaryColor}
          to={{
            pathname: generatePath(
              ROUTES.INSTITUTION.generateFullPath('NEWS_AND_ARTICLE'),
              { entity_type: entity_type, slug },
            ),
          }}
        >
          View All News and Articles
        </Flex>
      )}
    </Box>
  );
};
