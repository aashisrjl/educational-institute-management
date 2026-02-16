import { Box, Button, Flex, Text } from '@chakra-ui/react';
import {
  ArrowRightRounded,
  CharmCross,
  CharmTick,
} from '@eduPlatform/assets/svg';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/navigation';
import 'swiper/swiper-bundle.css';
import { AnswerAttemptType } from '../type';
import { useCallback } from 'react';
import { AnswerAttemptStatus } from '../constants';

export const QuestionNumber = ({
  questionId,
  answerLogData,
  solution,
  startNumber,
}: {
  questionId: number[];
  answerLogData?: AnswerAttemptType[];
  solution?: { [key: string]: boolean };
  startNumber: number;
}) => {
  const question_number = Array.from(
    { length: questionId?.length },
    (_, index) => startNumber + index + 1,
  );

  const AnswerAttempt = useCallback(
    (index: number): AnswerAttemptStatus => {
      if (solution && solution[questionId[index]] !== undefined) {
        const isCorrect = solution[questionId[index]];
        return isCorrect
          ? AnswerAttemptStatus.CORRECT
          : AnswerAttemptStatus.INCORRECT;
      }
      return AnswerAttemptStatus.NOT_ATTEMPTED;
    },
    [solution, questionId],
  );

  return (
    <Flex width={'100%'} justifyContent={'start'} p={0} position={'relative'}>
      <Swiper
        spaceBetween={16}
        modules={[Navigation]}
        navigation={{
          nextEl: '.swipper-arrow-right',
          prevEl: '.swipper-arrow-left',
        }}
        slidesPerView="auto"
        slidesPerGroup={3}
        style={{ display: 'flex', justifyContent: 'start', width: '100%' }}
      >
        <Button
          aria-label="Slide to previous"
          className="swipper-arrow-left"
          width={9}
          height={9}
          top={0}
          p={0}
          zIndex={1}
          position={'absolute'}
          left={0}
          variant={'transparentButton'}
          color={'primary.500'}
          fontSize={'30px'}
          fontWeight={'bold'}
          _disabled={{
            display: 'none',
          }}
        >
          <Box transform={'rotate(180deg)'}>
            <ArrowRightRounded />
          </Box>
        </Button>
        {question_number?.map((id: number, index: number) => (
          <SwiperSlide key={index} style={{ width: 'auto' }}>
            <Box
              p={2}
              width={9}
              color={
                answerLogData &&
                answerLogData.find((log) => log.question === questionId[index])
                  ? 'white'
                  : 'gray.500'
              }
              fontWeight={500}
              height={9}
              rounded={'full'}
              background={'gray.100'}
              fontSize={'sm'}
              display={'flex'}
              justifyContent={'center'}
              alignItems={'center'}
              cursor={'pointer'}
              onClick={() => {
                const element = document.getElementById(`${questionId[index]}`);
                if (element) {
                  element.scrollIntoView({ block: 'start' });
                }
              }}
              bgColor={
                answerLogData &&
                answerLogData.find((log) => log.question === questionId[index])
                  ? 'success.500'
                  : 'gray.100'
              }
            >
              {solution ? (
                <>
                  {AnswerAttempt(index) ===
                  AnswerAttemptStatus.NOT_ATTEMPTED ? (
                    <Text>{id}</Text>
                  ) : AnswerAttempt(index) === AnswerAttemptStatus.CORRECT ? (
                    <CharmTick />
                  ) : (
                    <CharmCross />
                  )}
                </>
              ) : (
                <Text>{id}</Text>
              )}
            </Box>
          </SwiperSlide>
        ))}
        <Button
          aria-label="Slide to previous"
          className="swipper-arrow-right"
          top={0}
          p={0}
          right={0}
          width={9}
          height={9}
          zIndex={1}
          position={'absolute'}
          variant={'transparentButton'}
          color={'primary.500'}
          fontSize={'30px'}
          fontWeight={'bold'}
          _disabled={{
            display: 'none',
          }}
        >
          <ArrowRightRounded />
        </Button>
      </Swiper>
    </Flex>
  );
};
