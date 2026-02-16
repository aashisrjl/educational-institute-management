import {
  Avatar,
  Button,
  Flex,
  HStack,
  ListItem,
  Spinner,
  Text,
  UnorderedList,
  VStack,
} from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { format, parseISO } from 'date-fns';
import { Link, generatePath, useParams } from 'react-router-dom';
import { useAskQuestionForm } from '../hooks/form/useAskQuestionForm';
import {
  InstitutionParamsType,
  QuestionAnswerType,
  SectionHeaderContentType,
} from '../types';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { useGetLatestAskQuestion } from '../hooks';

const questionAnswerTips = [
  'Make sure you don’t repeat the questions.',
  'Keep the questions short and to the point.',
  'Double chack grammer and spellings.',
];

export const QuestionAnswer = ({
  isList,
  questionAnswer,
  isNotExpandable,
  siteHeaderContent,
}: {
  questionAnswer?: QuestionAnswerType[];
  isNotExpandable?: boolean;
  isList?: boolean;
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const { slug } = useParams<InstitutionParamsType>();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const { askQuestionMethod, onSubmit } = useAskQuestionForm(
    slug ?? '',
    entity_type ?? '',
  );

  const { data, isLoading } = useGetLatestAskQuestion({
    type: entity_type ?? '',
    slug: slug ?? '',
    disabled: isNotExpandable,
  });

  const questionAnswerData = isNotExpandable ? questionAnswer : data;
  const { data: isAuthentication } = useIsAuthentication();

  return (
    <VStack
      alignItems={'center'}
      width={'100%'}
      py={isList ? 0 : { base: 8, lg: 20 }}
      gap={6}
      fontWeight={500}
    >
      {!isList && (
        <SectionHead
          header="QUESTION AND ANSWER"
          title={siteHeaderContent?.site_title}
          caption={siteHeaderContent?.site_content}
        />
      )}
      <HStack
        width={'100%'}
        gap={8}
        alignItems={'start'}
        flexDirection={{ base: 'column', xl: 'row' }}
      >
        {questionAnswerData?.length !== 0 && (
          <VStack flex={'55%'} width={'100%'} gap={6}>
            {isLoading ? (
              <Spinner />
            ) : (
              questionAnswerData?.map(
                ({
                  id,
                  ask_text,
                  answer_text,
                  ask_user,
                  ask_user_profile_picture,
                  created_at,
                  answer_user,
                }) => (
                  <VStack
                    alignItems={'start'}
                    boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
                    borderRadius={'8px'}
                    p={6}
                    gap={4}
                    key={id}
                    width={'100%'}
                  >
                    <Text
                      fontSize={'lg'}
                      fontWeight={600}
                      wordBreak={'break-word'}
                    >
                      {ask_text}
                    </Text>
                    <HStack
                      width={'100%'}
                      justifyContent={{ base: 'start', md: 'space-between' }}
                      alignItems={{ base: 'start', md: 'center' }}
                      flexDirection={{ base: 'column', md: 'row' }}
                    >
                      <HStack>
                        <Avatar
                          src={imagePath(ask_user_profile_picture)}
                          name={ask_user}
                          size={'sm'}
                        />
                        <VStack gap={1} alignItems={'start'}>
                          <Text fontSize={'15px'}>{ask_user}</Text>
                        </VStack>
                      </HStack>
                      <Text fontSize={'sm'} color={'secondaryColor'}>
                        Posted On:{' '}
                        <Text as={'span'} fontWeight={700}>
                          {format(parseISO(created_at), 'MMMM d, yyyy')}
                        </Text>
                      </Text>
                    </HStack>
                    {answer_text && (
                      <Text fontSize={'sm'} color={'gray.600'}>
                        <Text
                          as={'span'}
                          fontWeight={700}
                          color={'gray.700'}
                          textAlign={'justify'}
                          wordBreak={'break-word'}
                        >
                          Answer:{' '}
                        </Text>{' '}
                        &#x201C;
                        {answer_text}&#x201D;
                      </Text>
                    )}
                    {answer_user && (
                      <Text
                        fontSize={'sm'}
                        fontWeight={700}
                        color={'success.500'}
                      >
                        <Text as={'span'} fontWeight={500}>
                          Answered by:{' '}
                        </Text>
                        {answer_user}
                      </Text>
                    )}
                  </VStack>
                ),
              )
            )}
          </VStack>
        )}
        {!isList && (
          <VStack
            alignItems={'center'}
            width={'100%'}
            flex={'45%'}
            boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
            borderRadius={'16px'}
            p={6}
            gap={4}
          >
            <Text fontSize={'xl'} fontWeight={'bold'}>
              Ask Question
            </Text>
            <VStack
              as={'form'}
              gap={6}
              width={'100%'}
              onSubmit={askQuestionMethod.handleSubmit(onSubmit)}
            >
              <VStack gap={4} width={'100%'}>
                <VStack
                  alignItems={'start'}
                  width={'100%'}
                  p={4}
                  borderWidth={1}
                  borderColor={'gray.300'}
                  borderRadius={'8px'}
                  background={'gray.50'}
                >
                  <Text>Tips on getting good answers quickly</Text>
                  <UnorderedList
                    color={'gray.500'}
                    gap={'4px'}
                    fontSize={'13px'}
                  >
                    {questionAnswerTips.map((tips) => (
                      <ListItem key={tips}>{tips}</ListItem>
                    ))}
                  </UnorderedList>
                </VStack>
                <FormControl
                  label="Write your question"
                  name="ask_text"
                  inputControl="textarea"
                  control={askQuestionMethod.control}
                  hasBorder={true}
                  borderColor={'gray.300'}
                  resize={'none'}
                  rows={12}
                />
              </VStack>
              <Button
                alignSelf={'end'}
                px={3}
                type="submit"
                isDisabled={!isAuthentication}
              >
                Ask Question
              </Button>
            </VStack>
          </VStack>
        )}
      </HStack>
      {!isNotExpandable &&
        questionAnswerData &&
        questionAnswerData?.length > 2 && (
          <Flex
            as={Link}
            textDecoration={'underline'}
            justifyContent={'center'}
            mt={4}
            fontSize={'sm'}
            color={colors.primaryColor}
            to={{
              pathname: generatePath(
                ROUTES.INSTITUTION.generateFullPath('QUESTION_AND_ANSWER'),
                { entity_type: entity_type, slug },
              ),
            }}
          >
            View all questions
          </Flex>
        )}
    </VStack>
  );
};
