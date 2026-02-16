import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Flex,
  HStack,
  SimpleGrid,
  Text,
} from '@chakra-ui/react';
import { Download, EyeOutlined } from '@eduPlatform/assets/svg';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { Link } from 'react-router-dom';
import { handleDownload } from '@eduPlatform/utility/downloadFile';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useGenerateState } from '../hooks/customHooks/useGenerateState';
import { ArtifactsType, SiteHeaderContentType } from '../types';

export const QuestionSets = ({
  questionSetSolution,
  isNotExpandable,
  hideHeader,
  isSearchHidden,
  siteHeaderContent,
}: {
  questionSetSolution: ArtifactsType[];
  isNotExpandable?: boolean;
  hideHeader?: boolean;
  isSearchHidden?: boolean;
  siteHeaderContent?: SiteHeaderContentType;
}) => {
  const landingHeaderContent = {
    title: 'Discover Questions and Solutions',
    description: 'Discovering our practice question and solutions',
  };
  const state = useGenerateState();
  return (
    <Box width={'100%'}>
      {!hideHeader && (
        <SectionHead
          header={'QUESTIONS AND SOLUTIONS'}
          title={siteHeaderContent?.site_title ?? landingHeaderContent?.title}
          caption={
            siteHeaderContent?.site_content ?? landingHeaderContent?.description
          }
        />
      )}

      <SimpleGrid
        columns={
          !hideHeader || isSearchHidden
            ? { base: 1, md: 2, xl: 3 }
            : { base: 1, md: 2 }
        }
        gap={5}
        mt={!hideHeader ? 8 : 0}
      >
        {questionSetSolution?.map(({ title, description, id, file }) => (
          <Card key={id} backgroundColor={'gray.50'} shadow={'none'}>
            <CardHeader pb={0}>
              <Text
                textTransform={'capitalize'}
                color={colors.secondary[500]}
                py={1}
                fontSize={'sm'}
                fontWeight={600}
              >
                {'Solution'}
              </Text>
            </CardHeader>
            <CardBody
              pt={2}
              display={'flex'}
              flexDirection={'column'}
              width={'100%'}
              gap={4}
            >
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
                {description}
              </Text>
              <HStack alignSelf={'end'}>
                <Button
                  leftIcon={<EyeOutlined />}
                  px={4}
                  variant={'primary_light'}
                  as={'a'}
                  href={imagePath(file)}
                  target="_blank"
                >
                  View PDF
                </Button>
                <Button
                  leftIcon={<Download />}
                  px={4}
                  onClick={() => handleDownload(imagePath(file))}
                >
                  Download
                </Button>
              </HStack>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>

      {!isNotExpandable && questionSetSolution?.length > 2 && (
        <Flex
          as={Link}
          textDecoration={'underline'}
          justifyContent={'center'}
          mt={4}
          fontSize={'sm'}
          color={colors.primaryColor}
          to={ROUTES.PROTECTED.generateFullPath('QUESTION_SETS')}
          state={state}
        >
          View All
        </Flex>
      )}
    </Box>
  );
};
