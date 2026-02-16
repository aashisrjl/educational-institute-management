import { HStack, Text } from '@chakra-ui/react';
import { ClockPrimary } from '@eduPlatform/assets/svg';
import { useCountDownTimer } from '@eduPlatform/hooks/usetimer';
import { useEffect } from 'react';

export const ExamTimer = ({
  difference,
  submitExam,
}: {
  difference: number;
  submitExam: () => void;
}) => {
  const { hours, minutes, seconds, time } = useCountDownTimer(difference);

  useEffect(() => {
    if (time === 0) {
      submitExam();
    }
  }, [time]);
  return (
    <HStack display={'flex'} gap={2}>
      <ClockPrimary />
      <Text color={'primaryColor'}>
        Time left:{' '}
        {`${hours >= 10 ? hours : '0' + hours}:${minutes >= 10 ? minutes : '0' + minutes} :${seconds >= 10 ? seconds : '0' + seconds}`}
      </Text>
    </HStack>
  );
};
