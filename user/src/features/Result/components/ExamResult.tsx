import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { Score } from '@eduPlatform/assets/images';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { useLocation, useNavigate } from 'react-router-dom';
import { ExamResultType } from '../type';
import { resultText } from '../utils';
import { Marks } from './Marks';
import { Rank } from '@eduPlatform/assets/svg';

export const ExamResult = ({
  result,
  retakeTest,
}: {
  result: ExamResultType;
  retakeTest?: () => void;
}) => {
  const navigate = useNavigate();
  const pathname = useLocation().pathname;
  return (
    <HStack
      background={'white'}
      boxShadow={`0px 8px 64px 0px ${colors.cardShadowColor}`}
      justifyContent={'space-between'}
      width={'100%'}
      height={'fit-content'}
      px={10}
      py={{ base: 10, '2xl': 14 }}
      gap={8}
      borderRadius={'xl'}
      flexDirection={{ base: 'column', xl: 'row' }}
    >
      <VStack flex={1} px={{ base: 2, sm: 10 }} py={8} gap={6}>
        <Text fontSize={{ base: '26px', lg: '30px' }} fontWeight={700}>
          You Scored
        </Text>
        <Box position={'relative'} display={'flex'}>
          <Image src={Score} />
          <Box
            position={'absolute'}
            top={'0%'}
            height={'100%'}
            alignItems={'center'}
            width={'100%'}
            justifyContent={'center'}
            display={'flex'}
            flexDirection={'column'}
            color={'primary.500'}
          >
            <Text fontSize={'5xl'} fontWeight={800}>
              {Math.round(Number(result?.marks_obtained) * 10) / 10}
            </Text>

            <Text fontSize={'lg'}>Out of {result.full_marks ?? 0}</Text>
          </Box>
        </Box>
        <VStack width={'100%'}>
          <Text fontSize={{ base: 'xl', lg: 'xl' }} fontWeight={700}>
            {result?.marks_obtained >= (result?.pass_marks ?? 0)
              ? 'Well Done!'
              : 'Keep trying'}
          </Text>
          <Text textAlign={'center'} fontWeight={500} fontSize={'sm'}>
            {resultText(
              Number(result?.marks_obtained),
              result?.full_marks,
              result?.pass_marks ?? 0,
            )}
          </Text>
          {pathname === ROUTES.PROTECTED.generateFullPath('MOCK_EXAM') && (
            <HStack gap={1}>
              <Text>Not Satisfied? </Text>
              <Text
                color={'primary.500'}
                cursor={'pointer'}
                onClick={retakeTest}
              >
                Retake Test
              </Text>
            </HStack>
          )}
        </VStack>
      </VStack>
      <VStack
        flex={1}
        px={{ base: 2, sm: 10 }}
        py={8}
        gap={10}
        alignItems={'start'}
        width={'100%'}
      >
        <HStack width={'100%'} justifyContent={'space-between'}>
          <Text fontSize={{ base: 'xl', lg: '30px' }} fontWeight={700}>
            Summary
          </Text>
          {result?.rank && (
            <HStack>
              <Text fontWeight={'bold'}>Rank:</Text>
              <HStack gap={1}>
                {result?.rank > 3 ? <Text>{result?.rank}</Text> : <Rank />}
                <Text>/ {result.total_student_count ?? 0}</Text>
              </HStack>
            </HStack>
          )}
        </HStack>
        <VStack
          width={'100%'}
          maxHeight={56}
          gap={'10px'}
          overflowY={'auto'}
          css={{
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: colors.gray[200],
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: colors.gray[400],
              borderRadius: '4px',
            },
          }}
        >
          <Marks
            leftText={`Total Question: ${result.total_question_count ?? 0}`}
            backgroundColor="info.50"
            textColor="info.700"
          />
          {pathname === ROUTES.PROTECTED.generateFullPath('MOCK_EXAM') && (
            <>
              <Marks
                leftText="Total Right Answers"
                rightText={`${result.total_right_answers}/${result.total_question_count ?? 0}`}
                backgroundColor="success.50"
                textColor="success.700"
              />
              <Marks
                leftText="Total Wrong Answers"
                rightText={`${result.total_wrong_answers}/${result.total_question_count ?? 0}`}
                backgroundColor="error.50"
                textColor="error.700"
              />
              <Marks
                leftText="Total Question Attempted"
                backgroundColor="gray.50"
                rightText={`${result.total_questions_attempted}/${result.total_question_count ?? 0}`}
                textColor="gray.700"
              />
            </>
          )}
          {result?.section_result?.map(
            ({ section_name, marks_obtained, total_marks }) => (
              <Marks
                leftText={section_name}
                backgroundColor="gray.50"
                rightText={`${marks_obtained}/${total_marks ?? 0}`}
                textColor="gray.700"
              />
            ),
          )}
        </VStack>
        <HStack width={'100%'} gap={5}>
          <Button
            flex={1}
            variant={'outline'}
            onClick={() =>
              navigate(ROUTES.PROTECTED.generateFullPath('PROFILE'))
            }
          >
            Go Home
          </Button>
          {pathname === ROUTES.PROTECTED.generateFullPath('RESULT') && (
            <Button
              flex={1}
              onClick={() =>
                navigate(ROUTES.PROTECTED.generateFullPath('RESULTPREVIEW'), {
                  state: {
                    full_marks: result?.full_marks,
                    exam_name: result?.exam_name,
                    marks_obtained: result?.marks_obtained,
                    exam_id: result?.exam,
                    question_set_id: result?.question_set_id,
                  },
                })
              }
            >
              View Details
            </Button>
          )}
        </HStack>
      </VStack>
    </HStack>
  );
};
