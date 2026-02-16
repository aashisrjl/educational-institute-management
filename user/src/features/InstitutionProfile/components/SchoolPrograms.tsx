import { Box, Heading, SimpleGrid, Text, VStack } from '@chakra-ui/react';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { colors } from '@eduPlatform/theme';
import { SchoolPrograms, SectionHeaderContentType } from '../types';
import { NotFound } from '@eduPlatform/components/ErrorPage';

export const SchoolProgram = ({
  siteHeaderContent,
  program,
}: {
  program: SchoolPrograms[];
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const color = [colors.success[50], colors.primary[50], colors.secondary[50]];
  return (
    <Box width={'100%'} py={{ base: 8, lg: 20 }}>
      <SectionHead
        caption={siteHeaderContent?.site_title}
        title={siteHeaderContent?.site_content}
        header="OUR PROGRAMS"
      />
      {!program?.length ? (
        <NotFound />
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={5} mt={8}>
          {program.map(({ name, id, description }, index) => (
            <VStack
              gap={2}
              p={6}
              border={0}
              borderRadius={'10px'}
              key={id}
              background={color[index % color.length]}
              alignItems={'start'}
            >
              <Heading size={{ base: 'md', '2xl': 'lg' }}>{name}</Heading>
              <Text
                fontWeight={'light'}
                color={colors.gray[600]}
                wordBreak={'break-word'}
                whiteSpace={'wrap'}
                fontSize={{ base: 'sm', '2xl': 'md' }}
              >
                {description}
              </Text>
            </VStack>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};
