import {
  Box,
  Card,
  CardBody,
  Flex,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { BookIcon } from '@eduPlatform/assets/svg';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { Link } from 'react-router-dom';
import { ArtifactsType, SiteHeaderContentType } from '../types';
import { useGenerateState } from '../hooks/customHooks/useGenerateState';
import { imagePath } from '@eduPlatform/utility/imagePath';

export const Books = ({
  books,
  isNotExpandable,
  hideHeader,
  siteHeaderContent,
}: {
  books: ArtifactsType[];
  isNotExpandable?: boolean;
  hideHeader?: boolean;
  siteHeaderContent?: SiteHeaderContentType;
}) => {
  const color = [
    { iconColor: '#E37125', bg: 'primary.50' },
    { iconColor: '#1E85C7', bg: 'secondary.50' },
  ];
  const pattern = [0, 1, 1, 0];
  const landingHeaderContent = {
    title: 'The Ultimate Guide to your Exam Preparation',
    description: 'Unlock Your Management Future with Our popular Books!',
  };
  const state = useGenerateState();
  return (
    <VStack width={'100%'} gap={8}>
      {!hideHeader && (
        <SectionHead
          caption={
            siteHeaderContent?.site_content ?? landingHeaderContent?.description
          }
          title={siteHeaderContent?.site_title ?? landingHeaderContent?.title}
          header={'BOOKS'}
        />
      )}

      <SimpleGrid width={'100%'} columns={{ base: 1, lg: 2 }} gap={6}>
        {books?.map(({ title, description, id, file, author }, index) => (
          <Card
            key={id}
            direction={{ base: 'column', sm: 'row' }}
            overflow="hidden"
            variant="outline"
            px={{ base: 2, sm: 6 }}
            py={4}
            border={0}
            borderRadius={'20px'}
            shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
          >
            <CardBody as={Flex} alignItems={'center'} gap={6}>
              <Box
                py={10}
                px={{ base: 1, sm: 3 }}
                bgColor={color[pattern[index % pattern.length]].bg}
                rounded={'16px'}
              >
                <BookIcon
                  color={color[pattern[index % pattern.length]].iconColor}
                />
              </Box>
              <VStack alignItems={'start'}>
                <Text
                  fontWeight={'bold'}
                  wordBreak={'break-word'}
                  fontSize={'lg'}
                >
                  {title}
                </Text>
                <Text fontWeight={500} color={'secondaryColor'}>
                  {author}
                </Text>
                <Text
                  fontWeight={500}
                  color={'gray.500'}
                  noOfLines={3}
                  fontSize={'sm'}
                  textAlign={'justify'}
                  wordBreak={'break-word'}
                >
                  {description}
                </Text>
                <Box
                  as={'a'}
                  href={imagePath(file)}
                  target="_blank"
                  cursor={'pointer'}
                >
                  <LearnMoreButton
                    title="Read Book"
                    buttonProps={{ fontWeight: 500 }}
                  />
                </Box>
              </VStack>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>
      {!isNotExpandable && books?.length > 2 && (
        <Flex
          as={Link}
          textDecoration={'underline'}
          justifyContent={'center'}
          mt={4}
          fontSize={'sm'}
          color={'primaryColor'}
          to={ROUTES.PROTECTED.generateFullPath('BOOKS')}
          state={state}
        >
          View All
        </Flex>
      )}
    </VStack>
  );
};
