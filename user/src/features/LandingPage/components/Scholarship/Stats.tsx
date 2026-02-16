import { Box, Text } from '@chakra-ui/react';

export const ScholarshipStats = ({
  value,
  title,
}: {
  value: string;
  title: string;
}) => {
  return (
    <Box p={6} background={'gray.50'}>
      <Text textStyle={'sectionHeading'}>{value}</Text>
      <Text whiteSpace={'nowrap'} textStyle={'cardContent'}>
        {title}
      </Text>
    </Box>
  );
};
