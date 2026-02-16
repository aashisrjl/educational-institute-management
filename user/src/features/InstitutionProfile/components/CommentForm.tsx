import {
  Button,
  Collapse,
  Flex,
  HStack,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { GalleryIcon } from '@eduPlatform/assets/svg';
import { CommentPreviewImage } from './ForumImage';
import { useForumQuestionForm } from '../hooks/form/useForumForm';
import { convertToBase64WithFileName } from '@eduPlatform/utility/convertToBase64';
import { ForumConfirmation } from './ForumConfirmation';

type CommentFormProps = {
  forumId: number;
  isCommentOpen: boolean;
  onCommentClose: () => void;
};

export const CommentForm = ({
  forumId,
  isCommentOpen,
  onCommentClose,
}: CommentFormProps) => {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const { commentForm, onAddComment, commentPostLoading } =
    useForumQuestionForm();

  const onCloseHandler = () => {
    onClose();
    onCommentClose();
    commentForm.reset({ comment_image: '', text_content: '' });
  };

  const addComments = async (data: {
    text_content: string;
    comment_image?: File;
  }) => {
    if (data?.comment_image) {
      const base64Image = await convertToBase64WithFileName(
        data?.comment_image,
      );
      await onAddComment({
        text_content: data.text_content,
        forum_id: forumId,
        base64_image: base64Image?.base64,
        image_name: base64Image?.fileName,
      });
      onCloseHandler();
    } else {
      await onAddComment({
        text_content: data.text_content,
        forum_id: forumId,
      });
      onCloseHandler();
    }
  };

  return (
    <>
      <Collapse style={{ width: '100%', display: 'flex' }} in={isCommentOpen}>
        <VStack
          gap={4}
          width={'100%'}
          as={'form'}
          onSubmit={commentForm.handleSubmit(onOpen)}
        >
          <FormControl
            width={'100%'}
            inputControl="textarea"
            hasBorder
            name={'text_content'}
            control={commentForm.control}
            background={'white'}
            placeholder={'Add a comment...'}
            rounded={'lg'}
          />
          <HStack justifyContent={'space-between'} width={'100%'}>
            <Flex width={'min-content'}>
              <FormControl
                name="comment_image"
                inputControl="image_upload"
                control={commentForm.control}
                w={'min-content'}
                uploadComponent={
                  <Button
                    aria-label="upload image"
                    variant={'light_gray_outline'}
                    leftIcon={<GalleryIcon width={20} height={20} />}
                  >
                    Add Image
                  </Button>
                }
                hasCropper={false}
                previewComponent={
                  !commentForm.watch('comment_image')
                    ? undefined
                    : CommentPreviewImage
                }
                componentProps={{ gap: 2, flexDirection: 'row' }}
              />
            </Flex>
            <HStack gap={4}>
              <Button
                variant={'light_red'}
                fontSize={'sm'}
                onClick={onCloseHandler}
              >
                Cancel
              </Button>
              <Button
                variant={'secondary_fill'}
                fontSize={'sm'}
                type="submit"
                isDisabled={
                  !commentForm.watch('comment_image') &&
                  !commentForm.watch('text_content')
                }
              >
                Post comment
              </Button>
            </HStack>
          </HStack>
        </VStack>
      </Collapse>
      <ForumConfirmation
        submitButton={
          <Button
            onClick={commentForm.handleSubmit(addComments)}
            isLoading={commentPostLoading}
          >
            Add
          </Button>
        }
        onClose={onClose}
        onOpen={onOpen}
        isOpen={isOpen}
      />
    </>
  );
};
