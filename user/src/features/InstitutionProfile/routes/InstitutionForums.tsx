import { Button, HStack, Text, useDisclosure, VStack } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { ForumImageUpload, PreviewImage } from '../components/ForumImage';
import { Forums } from '../components/Forums';
import { useForumQuestionForm } from '../hooks/form/useForumForm';
import { useEffect } from 'react';
import { useForumStore } from '../store/useForumStore';
import { ForumInstitutions } from '../components/ForumInstitutions';

export const InstitutionForums = () => {
  const { forumQuestionForm, onSubmit, questionPostLoading } =
    useForumQuestionForm();
  const { onOpen, onClose, isOpen } = useDisclosure();

  const { resetState } = useForumStore();

  const closeHander = () => {
    forumQuestionForm.reset({});
    onClose();
  };

  const addQuestion = async (data: { question_text: string; image?: File }) => {
    await onSubmit(data);
    closeHander();
  };

  useEffect(() => {
    resetState();
  }, []);

  return (
    <>
      <AppLayout breadcrumb={['FORUMS']}>
        <VStack width={'100%'} gap={6}>
          <HStack
            justifyContent={'space-between'}
            width={'100%'}
            onSubmit={forumQuestionForm.handleSubmit(onOpen)}
            as={'form'}
          >
            <Text fontSize={'lg'} fontWeight={'bold'}>
              Forums
            </Text>
            <Button
              alignSelf={'end'}
              px={5}
              py={1}
              fontSize={'xs'}
              onClick={onOpen}
            >
              Add Question
            </Button>
          </HStack>
          <HStack alignItems={'start'} width={'100%'} gap={10}>
            <ForumInstitutions />
            <Forums />
          </HStack>
        </VStack>
      </AppLayout>
      <ModalComponent
        onOpen={onOpen}
        onClose={closeHander}
        isOpen={isOpen}
        hasFooter={false}
        hasCrossButton={true}
        hideButton={true}
      >
        <VStack
          as={'form'}
          width={'100%'}
          pb={4}
          onSubmit={forumQuestionForm.handleSubmit(addQuestion)}
          gap={8}
          alignItems={'start'}
        >
          <Text fontSize={'xl'} fontWeight={800}>
            Add Question
          </Text>
          <VStack width={'100%'} gap={4}>
            <FormControl
              placeholder="Enter your Question"
              name="question_text"
              label="Question"
              inputControl="textarea"
              control={forumQuestionForm.control}
              hasBorder={true}
              borderColor={'gray.300'}
              resize={'none'}
              rows={5}
            />
            <FormControl
              name="image"
              label="Image"
              inputControl="image_upload"
              control={forumQuestionForm.control}
              uploadComponent={<ForumImageUpload />}
              hasCropper={false}
              previewComponent={PreviewImage}
              componentProps={{
                flexDirection: 'column-reverse',
                width: '100%',
              }}
            />
          </VStack>
          <HStack width={'100%'} justifyContent={'end'} gap={4}>
            <Button
              px={5}
              py={1}
              fontSize={'sm'}
              variant={'light_red'}
              onClick={closeHander}
            >
              Cancel
            </Button>
            <Button
              px={5}
              py={1}
              fontSize={'sm'}
              isLoading={questionPostLoading}
              type="submit"
            >
              Add Question
            </Button>
          </HStack>
        </VStack>
      </ModalComponent>
    </>
  );
};
