import {
  Button,
  Collapse,
  Flex,
  HStack,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { useForumQuestionForm } from '../hooks/form/useForumForm';
import { ForumConfirmation } from './ForumConfirmation';
import { convertToBase64WithFileName } from '@eduPlatform/utility/convertToBase64';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { GalleryIcon } from '@eduPlatform/assets/svg';
import { CommentPreviewImage } from './ForumImage';

export const ReplyForm = ({
  isOpen,
  forumId,
  parent,
  onClose,
}: {
  isOpen: boolean;
  forumId: number;
  parent: number;
  onClose: () => void;
}) => {
  const {
    onOpen: onOpenReply,
    onClose: onCloseReply,
    isOpen: isReplyOpen,
  } = useDisclosure();

  const onCloseHandler = () => {
    onClose();
    onCloseReply();
    replyForm.reset({ comment_image: '', text_content: '' });
  };

  const { replyForm, onAddReply, commentPostLoading } = useForumQuestionForm();
  const addReply = async (data: {
    text_content: string;
    comment_image?: File;
  }) => {
    if (data?.comment_image) {
      const base64Image = await convertToBase64WithFileName(
        data?.comment_image,
      );
      await onAddReply({
        forum_id: forumId,
        text_content: data?.text_content,
        parent: parent,
        base64_image: base64Image?.base64,
        image_name: base64Image?.fileName,
      });
      onCloseHandler();
    } else {
      await onAddReply({
        forum_id: forumId,
        text_content: data?.text_content,
        parent: parent,
      });
      onCloseHandler();
    }
  };
  return (
    <>
      <Collapse in={isOpen} style={{ width: '100%', display: 'flex' }}>
        <VStack
          gap={4}
          width={'100%'}
          as={'form'}
          onSubmit={replyForm.handleSubmit(onOpenReply)}
        >
          <FormControl
            width={'100%'}
            inputControl="textarea"
            hasBorder
            name={'text_content'}
            control={replyForm.control}
            background={'white'}
            placeholder={'Add a reply...'}
            rounded={'lg'}
          />
          <HStack justifyContent={'space-between'} width={'100%'}>
            <Flex width={'min-content'}>
              <FormControl
                name="comment_image"
                inputControl="image_upload"
                control={replyForm.control}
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
                  !replyForm.watch('comment_image')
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
                  !replyForm.watch('text_content') &&
                  !replyForm.watch('comment_image')
                }
              >
                Post reply
              </Button>
            </HStack>
          </HStack>
        </VStack>
      </Collapse>
      <ForumConfirmation
        submitButton={
          <Button
            onClick={replyForm.handleSubmit((data) => addReply(data))}
            isLoading={commentPostLoading}
          >
            Add
          </Button>
        }
        onClose={onCloseReply}
        onOpen={onOpenReply}
        isOpen={isReplyOpen}
      />
    </>
  );
};
