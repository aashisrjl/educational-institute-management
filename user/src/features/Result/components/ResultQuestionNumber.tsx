import { Box, Button, Flex, Text } from '@chakra-ui/react';
import {
  ArrowRightRounded,
  CharmCross,
  CharmTick,
  // CharmCross,
  // CharmTick,
} from '@eduPlatform/assets/svg';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// import { AnswerAttemptStatus } from '@eduPlatform/features/Exam/constants';
import { useCallback } from 'react';
import 'swiper/css/navigation';
import 'swiper/swiper-bundle.css';
import { ResultPreviewDataType } from '../type';
import { AnswerAttemptStatus } from '@eduPlatform/features/Exam';
import { getSelectionDetails } from '@eduPlatform/features/Exam';

export const ResultQuestionNumber = ({
  resultDataPreview,
}: {
  resultDataPreview: ResultPreviewDataType[];
}) => {
  const AnswerAttempt = useCallback((index: number) => {
    if (
      resultDataPreview &&
      resultDataPreview[index] &&
      resultDataPreview[index].exam_attempt_details
    ) {
      const { isCorrect } = getSelectionDetails({
        question: resultDataPreview[index],
        selectedOption:
          resultDataPreview[
            index
          ]?.exam_attempt_details?.answer_option?.toString(),
      });
      return isCorrect
        ? AnswerAttemptStatus.CORRECT
        : AnswerAttemptStatus.INCORRECT;
    }
    return AnswerAttemptStatus.NOT_ATTEMPTED;
  }, []);
  return (
    <Flex maxW={'100%'} justifyContent={'start'} p={0} position={'relative'}>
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
        {resultDataPreview?.map((_, index: number) => (
          <SwiperSlide key={index} style={{ width: 'auto' }}>
            <Box
              p={2}
              width={9}
              color={'gray.500'}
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
                const element = document.getElementById(
                  `${resultDataPreview[index].id}`,
                );
                if (element) {
                  element.scrollIntoView({ block: 'start' });
                }
              }}
              bgColor={'gray.100'}
            >
              {resultDataPreview && (
                <>
                  {AnswerAttempt(index) ===
                  AnswerAttemptStatus.NOT_ATTEMPTED ? (
                    <Text>{index + 1}</Text>
                  ) : AnswerAttempt(index) === AnswerAttemptStatus.CORRECT ? (
                    <CharmTick />
                  ) : (
                    <CharmCross />
                  )}
                </>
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
