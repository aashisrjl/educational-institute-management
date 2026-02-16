import { Button, HStack, Text, VStack } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { ForumImageUpload, PreviewImage } from './ForumImage';
import { useForumQuestionForm } from '../hooks/form/useForumForm';
import {
  useEditComments,
  useEditForum,
  useSingleComment,
  useSingleForum,
} from '../hooks/query/useForumDetail';
import React, { useEffect } from 'react';
import { z } from 'zod';
import { commentSchema, forumSchema } from '../schema/institutionForumSchema';
import { convertToBase64WithFileName } from '@eduPlatform/utility/convertToBase64';

export const EditForum = ({
  type,
  isOpen,
  onOpen,
  onClose,
  id,
  forum,
  parentId,
  setHideComments,
}: {
  type: 'forum' | 'comment' | 'reply';
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  id: number;
  forum?: number;
  parentId?: number;
  setHideComments?: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { forumQuestionForm, commentForm } = useForumQuestionForm();

  const { data: forumDetail } = useSingleForum(id, type === 'forum' && isOpen);
  const { data: commentDetail } = useSingleComment(
    id,
    forum ?? 0,
    type !== 'forum' && isOpen,
  );
  const { mutateAsync: editForum, isPending: forumPending } = useEditForum();
  const { mutateAsync: editComment, isPending: commentPending } =
    useEditComments();

  const closeHander = () => {
    forumQuestionForm.reset({});
    commentForm.reset({});
    onClose();
  };

  const onEditForum = async (data: z.infer<typeof forumSchema>) => {
    const { question_text, image } = data;
    const payload = { id, question_text };
    if (image instanceof File) {
      const base64Image = await convertToBase64WithFileName(image);
      Object.assign(payload, {
        base_64_image: base64Image.base64,
        image_name: base64Image.fileName,
      });
    } else if (typeof image === 'string' && image !== '') {
      Object.assign(payload, { image_url: image });
    }
    await editForum(payload);

    if (setHideComments) setHideComments(true);
    closeHander();
  };

  const onEditComment = async (data: z.infer<typeof commentSchema>) => {
    const { text_content, comment_image } = data;
    const payload = {
      text_content,
      forumId: forum ?? 0,
      parentId,
      id,
      type,
    };
    if (comment_image instanceof File) {
      const base64Image = await convertToBase64WithFileName(comment_image);
      Object.assign(payload, {
        base64_image: base64Image?.base64,
        image_name: base64Image?.fileName,
      });
    } else if (typeof comment_image === 'string' && comment_image !== '') {
      Object.assign(payload, { image_url: comment_image });
    }
    await editComment(payload);
    closeHander();
  };

  useEffect(() => {
    if (forumDetail) {
      forumQuestionForm.reset({
        question_text: forumDetail?.question_text,
        image: forumDetail?.image,
      });
    }
    if (commentDetail) {
      commentForm.reset({
        text_content: commentDetail?.text_content,
        comment_image: commentDetail?.image,
      });
    }
  }, [forumDetail, commentDetail]);
  return (
    <>
      {type === 'forum' ? (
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
            onSubmit={forumQuestionForm.handleSubmit(onEditForum)}
            gap={8}
            alignItems={'start'}
          >
            <Text fontSize={'xl'} fontWeight={800}>
              Edit Question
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
                isDeleteable={true}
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
                isLoading={forumPending}
                type="submit"
              >
                Submit
              </Button>
            </HStack>
          </VStack>
        </ModalComponent>
      ) : (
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
            gap={8}
            alignItems={'start'}
            onSubmit={commentForm.handleSubmit(onEditComment)}
          >
            <Text fontSize={'xl'} fontWeight={800}>
              Edit Comment
            </Text>
            <VStack width={'100%'} gap={4}>
              <FormControl
                placeholder="Enter your comment"
                name="text_content"
                label="Comments"
                inputControl="textarea"
                control={commentForm.control}
                hasBorder={true}
                borderColor={'gray.300'}
                resize={'none'}
                rows={5}
              />
              <FormControl
                name="comment_image"
                label="Image"
                inputControl="image_upload"
                control={commentForm.control}
                uploadComponent={<ForumImageUpload />}
                hasCropper={false}
                previewComponent={PreviewImage}
                componentProps={{
                  flexDirection: 'column-reverse',
                  width: '100%',
                }}
                isDeleteable={true}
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
                isLoading={commentPending}
                type="submit"
              >
                Submit
              </Button>
            </HStack>
          </VStack>
        </ModalComponent>
      )}
    </>
  );
};
