import { Button, HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useParams } from 'react-router-dom';
import { QuestionAnswer } from '../components/QuestionAnswer';
import { useAskQuestionForm } from '../hooks/form/useAskQuestionForm';
import { useQuestionAnswerList } from '../hooks/query/useQuestionQuery';
import { InstitutionParamsType } from '../types';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';

export const InstitutionQuestion = () => {
  const { slug, entity_type } = useParams<InstitutionParamsType>();
  const { data: questionAnswerList, isLoading } = useQuestionAnswerList(
    slug ?? '',
    entity_type ?? '',
  );
  const { askQuestionMethod, onSubmit } = useAskQuestionForm(
    slug ?? '',
    entity_type ?? '',
  );

  const { data: isAuthentication } = useIsAuthentication();

  return (
    <AppLayout breadcrumb={['QUESTION_AND_ANSWER']} parentProps={{ gap: 8 }}>
      {isAuthentication && (
        <VStack width={'100%'} gap={4} alignItems={'start'} pt={6}>
          <Text fontSize={'xl'} fontWeight={800}>
            Get Answers on Admission, Campus Life and many more
          </Text>
          <HStack
            as={'form'}
            gap={6}
            width={'100%'}
            onSubmit={askQuestionMethod.handleSubmit(onSubmit)}
          >
            <FormControl
              placeholder="Ask your Question"
              name="ask_text"
              inputControl="textarea"
              control={askQuestionMethod.control}
              hasBorder={true}
              borderColor={'gray.300'}
              resize={'none'}
              rows={1}
            />
            <Button
              alignSelf={'end'}
              px={5}
              py={1}
              fontSize={'xs'}
              type="submit"
            >
              Add Question
            </Button>
          </HStack>
        </VStack>
      )}
      <VStack width={'100%'} alignItems={'start'} gap={4}>
        <Text fontSize={'xl'} fontWeight={800}>
          Questions and Answers
        </Text>
        {isLoading ? (
          <Spinner alignSelf={'center'} />
        ) : !questionAnswerList?.length ? (
          <NotFound message="No question and answer data available" />
        ) : (
          <QuestionAnswer
            questionAnswer={questionAnswerList ?? []}
            isNotExpandable={true}
            isList={true}
          />
        )}
      </VStack>
    </AppLayout>
  );
};
