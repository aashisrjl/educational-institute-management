import {
  Avatar,
  Box,
  Button,
  Collapse,
  Divider,
  HStack,
  Image,
  Spinner,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { MessageIcon } from '@eduPlatform/assets/svg';
import {
  ForumCommentsType,
  toggelFunction,
} from '@eduPlatform/features/InstitutionProfile';
import { breakArray } from '@eduPlatform/utility/breakArray';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { format, parseISO } from 'date-fns';
import { useMemo, useState } from 'react';
import { totalCommentsDisplay } from '../constants';
import { useForumStore } from '../store/useForumStore';
import { Replies } from './Replies';
import { ReplyForm } from './ReplyForm';
import { ImagePreview } from '@eduPlatform/components/ImagePreview';
import { Report } from './Report';
import { LikeForum } from './LikeForum';
import { CommentForm } from './CommentForm';
import { LikeComment } from './LikeComment';
import { useGetForumComments } from '../hooks/query/useInstitutionForum';
import { convertToLink } from '@eduPlatform/utility/convertToLink';

type CommentProps = {
  forumId: number;
  hasLiked: boolean;
  forumEditable: boolean;
  likeCount: number;
};

export const Comments = ({
  forumId,
  hasLiked,
  forumEditable,
  likeCount,
}: CommentProps) => {
  // Custom hook for adding comments to state
  const { mutateAsync: getComments, isPending } = useGetForumComments();

  // entire comment section visibility state
  const [hideComments, setHideComments] = useState(true);

  const [currentImage, setCurrentImage] = useState('');
  const previewImage = (image: string) => {
    setCurrentImage(image);
    onPreviewOpen();
  };

  const { forumComments, commentCount } = useForumStore();

  // reply form visibility state
  const [openReplies, setOpenReplies] = useState<{ [key: string]: boolean }>(
    {},
  );

  const {
    onOpen: onPreviewOpen,
    onClose: onPreviewClose,
    isOpen: isPreviewOpen,
  } = useDisclosure();

  const [openComments, setOpenComments] = useState<{ [key: string]: boolean }>({
    0: true,
  });

  const comments = useMemo(
    () => forumComments.find(({ forumId: id }) => id === forumId)?.comments,
    [forumComments],
  );

  // Splits the comments data into subarrays, each with a maximum custom define length(6)
  const collapsableComments = useMemo(() => {
    return breakArray<ForumCommentsType>({
      array: (comments ?? []) as ForumCommentsType[],
      size: totalCommentsDisplay,
    });
  }, [comments]);

  const {
    isOpen: isCommentOpen,
    onOpen: onCommentOpen,
    onClose: onCommentClose,
  } = useDisclosure();

  const toggleComments = async () => {
    if (hideComments) {
      const forumExists = forumComments.some(
        ({ forumId: id }) => id === forumId,
      );
      if (!forumExists) {
        await getComments(forumId);
      }
    }
    setHideComments((prevState) => !prevState);
  };
  return (
    <VStack width={'100%'} alignItems={'start'} gap={3}>
      <Divider />
      <VStack width={'100%'}>
        <HStack gap={4} justifyContent={'space-between'} width={'100%'}>
          <LikeForum
            liked={hasLiked}
            entityType="forum"
            id={forumId}
            likesCount={likeCount}
          />
          <Button
            variant={!hideComments ? 'secondary' : 'ghost'}
            color={'gray.500'}
            fontSize={'sm'}
            py={4}
            gap={2}
            isLoading={isPending}
            onClick={
              (commentCount[forumId] ?? 0) > 0 ? toggleComments : onCommentOpen
            }
          >
            <MessageIcon />
            <Text>{commentCount[forumId] ?? 0} comments</Text>
          </Button>
          <HStack gap={10}>
            <Report
              entityType="forum"
              id={forumId}
              isEditable={forumEditable}
              type="forum"
              setHideComments={setHideComments}
            />
            <Button
              display={{ base: 'none', md: 'flex' }}
              variant={'secondary_fill'}
              onClick={onCommentOpen}
              visibility={isCommentOpen ? 'hidden' : 'visible'}
            >
              Comment
            </Button>
          </HStack>
        </HStack>
        <Button
          display={{ base: 'flex', md: 'none' }}
          variant={'secondary_fill'}
          width={'100%'}
          onClick={onCommentOpen}
          visibility={isCommentOpen ? 'hidden' : 'visible'}
        >
          Comment
        </Button>
      </VStack>
      <CommentForm
        forumId={forumId}
        isCommentOpen={isCommentOpen}
        onCommentClose={onCommentClose}
      />

      {/* Component to toggle the entire comment section visibility */}
      <VStack gap={4} width={'100%'}>
        <Collapse
          in={!hideComments}
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
          transition={{ enter: { duration: 0.7 }, exit: { duration: 0.2 } }}
          animateOpacity
        >
          <Text fontWeight={500}>Comments</Text>
          {/* Displays a defined number(3) of comments with each expansion */}
          {isPending ? (
            <Spinner />
          ) : (
            !!collapsableComments?.length &&
            collapsableComments?.map((commentStack, index) => (
              <Collapse
                key={index}
                in={openComments[index]}
                style={{ width: '100%', display: 'flex' }}
                transition={{
                  enter: { duration: 0.7 },
                  exit: { duration: 0.2 },
                }}
                animateOpacity
              >
                <VStack gap={4} width={'100%'} alignItems={'start'}>
                  {commentStack?.map(
                    ({
                      text_content,
                      full_name,
                      replies,
                      created_at,
                      id,
                      profile_picture,
                      image,
                      has_liked,
                      like_count,
                      editable,
                    }) => (
                      <VStack
                        alignItems={'start'}
                        borderRadius={'8px'}
                        gap={2}
                        width={'100%'}
                        key={id}
                      >
                        <HStack width={'100%'} gap={3} alignItems={'start'}>
                          <Avatar
                            src={imagePath(profile_picture)}
                            name={full_name}
                            size={'sm'}
                          />
                          <VStack alignItems={'start'} gap={0}>
                            <VStack alignItems={'start'}>
                              <HStack>
                                <Text fontWeight={500}>{full_name}</Text>
                                <Text fontSize={'sm'} color={'gray.600'}>
                                  {format(parseISO(created_at), 'MMMM d, yyyy')}
                                </Text>
                              </HStack>

                              <Text
                                color={'gray.600'}
                                fontSize={'sm'}
                                wordBreak={'break-word'}
                              >
                                {convertToLink(text_content)}
                              </Text>
                              {/* toggle reply form */}
                              {image && (
                                <>
                                  <Box
                                    cursor={'pointer'}
                                    onClick={() =>
                                      previewImage(imagePath(image ?? ''))
                                    }
                                  >
                                    <Image
                                      src={imagePath(image ?? '')}
                                      width={72}
                                      height={48}
                                      rounded={'md'}
                                    />
                                  </Box>
                                  <ImagePreview
                                    height={'500px'}
                                    title="Preview Image"
                                    fileImage={currentImage}
                                    isOpen={isPreviewOpen}
                                    onOpen={onPreviewOpen}
                                    onClose={onPreviewClose}
                                  />
                                </>
                              )}
                            </VStack>
                            <HStack gap={4}>
                              <LikeComment
                                liked={has_liked}
                                likesCount={like_count ?? 0}
                                entityType="comment"
                                id={id}
                                type="comment"
                                forumId={forumId}
                              />
                              <Box
                                as={'u'}
                                color={'gray.500'}
                                fontSize={'sm'}
                                p={0}
                                cursor={'pointer'}
                                onClick={() =>
                                  toggelFunction({
                                    id: `${id}`,
                                    addToggleData: setOpenReplies,
                                  })
                                }
                              >
                                {openReplies[id] ? 'Close' : 'Reply'}
                              </Box>
                              <Report
                                entityType="comment"
                                id={id}
                                forumId={forumId}
                                isEditable={editable}
                                type="comment"
                              />
                            </HStack>
                          </VStack>
                        </HStack>
                        <VStack width={'100%'} pl={10} alignItems={'start'}>
                          <ReplyForm
                            isOpen={openReplies[id]}
                            parent={id}
                            forumId={forumId}
                            onClose={() =>
                              setOpenReplies((prev) => ({
                                ...prev,
                                [id]: false,
                              }))
                            }
                          />
                          <Replies
                            commentId={id}
                            forumId={forumId}
                            totalReplies={(!!replies && replies?.length) ?? 0}
                            replies={replies}
                          />
                        </VStack>
                      </VStack>
                    ),
                  )}
                  {/* Show comments of custom defined length(6) */}
                  {!openComments[index + 1] &&
                    index < collapsableComments?.length - 1 && (
                      <Box
                        cursor={'pointer'}
                        color={'secondary.500'}
                        fontSize={'sm'}
                        p={0}
                        fontWeight={500}
                        onClick={() =>
                          toggelFunction({
                            id: `${index + 1}`,
                            addToggleData: setOpenComments,
                          })
                        }
                      >
                        Show More Comments
                      </Box>
                    )}
                </VStack>
              </Collapse>
            ))
          )}
        </Collapse>
      </VStack>
    </VStack>
  );
};
