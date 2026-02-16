import { HStack, Text, VStack } from '@chakra-ui/react';
import { colors } from '@eduPlatform/theme';
import { ActivitiesBadge } from './ActivitiesBadge';
export const Activities = () => {
  return (
    <VStack
      alignItems={'start'}
      width={'100%'}
      flex={'40%'}
      boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
      borderRadius={'20px'}
      p={6}
      overflowX={{ base: 'auto', md: 'visible' }}
    >
      <Text fontSize={'xl'} fontWeight={'bold'}>
        Activities
      </Text>
      <HStack
        flexWrap={{ sm: 'wrap', '2xl': 'nowrap' }}
        flexDirection={{ base: 'column', sm: 'row' }}
        width={'100%'}
        justifyContent={'space-between'}
      >
        <ActivitiesBadge
          color={colors.gradientColor.blue}
          title="Exam Attempts"
          value={35}
        />
        <ActivitiesBadge
          color={colors.gradientColor.orange}
          title="Success Rate"
          value={35 + '%'}
        />
        <ActivitiesBadge
          color={colors.gradientColor.green}
          title="Highest Marks"
          value={35 + '%'}
        />
      </HStack>
    </VStack>
  );
};
