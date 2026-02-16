import { Box, Card, CardBody, SimpleGrid, Text } from '@chakra-ui/react';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { colors } from '@eduPlatform/theme';
import { JobProspectsType } from '../types';
import { NotFound } from '@eduPlatform/components/ErrorPage';

export const JobProspects = ({
  jobProspectus,
}: {
  jobProspectus?: JobProspectsType[];
}) => {
  return (
    <Box width={'100%'} py={{ base: 8, lg: 20 }}>
      <SectionHead
        header="JOB PROSPECTS"
        title="Your Ticket to a Rewarding Career"
        caption="Discover the Best Colleges, Universities, and Schools for Your Future Success"
      />
      {!jobProspectus?.length ? (
        <NotFound />
      ) : (
        <SimpleGrid columns={[1, 2, null, 4]} gap={4} rowGap={5} mt={8}>
          {jobProspectus?.map(({ job_name, description, id }) => (
            <Card
              key={id}
              shadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
              borderRadius={'16px'}
            >
              <CardBody py={7} px={6}>
                <Text
                  fontSize={'lg'}
                  fontWeight={'bold'}
                  wordBreak={'break-word'}
                >
                  {job_name}
                </Text>
                <Text
                  fontWeight={'light'}
                  color={colors.gray[600]}
                  noOfLines={5}
                  fontSize={{ base: 'sm', '2xl': 'md' }}
                  textAlign={'justify'}
                  wordBreak={'break-word'}
                >
                  {description}
                </Text>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
};
