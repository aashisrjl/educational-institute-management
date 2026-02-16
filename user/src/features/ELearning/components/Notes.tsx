import { Box, Card, CardBody, Flex, Text, VStack } from '@chakra-ui/react';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { Link } from 'react-router-dom';
import { useGenerateState } from '../hooks/customHooks/useGenerateState';
import { NotesType, SiteHeaderContentType } from '../types';
import { imagePath } from '@eduPlatform/utility/imagePath';

export const Notes = ({
  notes,
  isNotExpandable,
  hideHeader,
  isSearchHidden,
  siteHeaderContent,
}: {
  notes: NotesType[];
  isNotExpandable?: boolean;
  hideHeader?: boolean;
  isSearchHidden?: boolean;
  siteHeaderContent?: SiteHeaderContentType;
}) => {
  const landingHeaderContent = {
    title: 'Discover our Featured Notes',
    description:
      'Discover the most Popular Colleges, Universities, and Schools for Your Future Success',
  };
  const state = useGenerateState();
  return (
    <VStack width={'100%'} gap={6}>
      {!hideHeader && (
        <SectionHead
          caption={
            siteHeaderContent?.site_content ?? landingHeaderContent?.description
          }
          title={siteHeaderContent?.site_title ?? landingHeaderContent?.title}
          header={'NOTES'}
        />
      )}

      <Flex
        display={hideHeader ? 'grid' : 'flex'}
        gridTemplateColumns={
          isSearchHidden
            ? { base: 'repeat(1, 1fr)', lg: 'repeat(3, 1fr)' }
            : { base: 'repeat(1, 1fr)', lg: 'repeat(2, 1fr)' }
        }
        justifyContent={hideHeader ? 'space-between' : 'center'}
        alignItems={hideHeader ? 'center' : 'start'}
        width={'100%'}
        gap={{ base: 2, md: 3, xl: 10 }}
        flexWrap={'wrap'}
        flexDirection={hideHeader ? { base: 'column', md: 'row' } : 'row'}
      >
        {notes?.map(({ id, name, description, file }) => (
          <Card
            key={id}
            height={'200px'}
            minW={hideHeader ? '300px' : 'unset'}
            width={
              hideHeader
                ? '100%'
                : {
                    base: '100%',
                    sm: '400px',
                    md: '250px',
                    lg: '300px',
                    xl: '300px',
                    '2xl': '330px',
                  }
            }
            direction={{ base: 'column', sm: 'row' }}
            overflow="hidden"
            variant="outline"
            px={6}
            py={4}
            border={0}
            borderRadius={'10px'}
            shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
          >
            <CardBody
              as={Flex}
              flexDirection={'column'}
              justifyContent={'space-between'}
              gap={2}
            >
              <VStack width={'100%'} alignItems={'start'}>
                <Text
                  fontWeight={'bold'}
                  noOfLines={1}
                  wordBreak={'break-word'}
                  fontSize={'lg'}
                >
                  {name}
                </Text>

                <Text
                  fontWeight={'light'}
                  color={'gray.600'}
                  noOfLines={2}
                  fontSize={{ base: 'sm', '2xl': 'md' }}
                  textAlign={'justify'}
                  wordBreak={'break-word'}
                >
                  {description}
                </Text>
              </VStack>
              <Box
                alignSelf={'end'}
                justifySelf={'end'}
                as="a"
                href={imagePath(file)}
                target="_blank"
              >
                <LearnMoreButton title="Learn More" />
              </Box>
            </CardBody>
          </Card>
        ))}
      </Flex>
      {!isNotExpandable && notes?.length > 3 && (
        <Flex
          as={Link}
          textDecoration={'underline'}
          justifyContent={'center'}
          mt={4}
          fontSize={'sm'}
          color={'primaryColor'}
          to={ROUTES.PROTECTED.generateFullPath('NOTES')}
          state={state}
        >
          View All
        </Flex>
      )}
    </VStack>
  );
};
