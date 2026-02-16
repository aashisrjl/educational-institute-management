import {
  Avatar,
  Box,
  Collapse,
  HStack,
  Image,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { breakArray } from '@eduPlatform/utility/breakArray';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { totalRepliesDisplay } from '../constants';
import {
  ForumCommentsType,
  toggelFunction,
} from '@eduPlatform/features/InstitutionProfile';
import { ImagePreview } from '@eduPlatform/components/ImagePreview';
import { Report } from './Report';
import { LikeComment } from './LikeComment';
import { convertToLink } from '@eduPlatform/utility/convertToLink';

export const Replies = ({
  totalReplies,
  replies,
  forumId,
  commentId,
}: {
  totalReplies: number;
  forumId: number;
  commentId: number;
  replies: ForumCommentsType[];
}) => {
  // Splits the replies data into subarrays, each with a maximum custom define length(6)
  const collapsableReplies = breakArray<ForumCommentsType>({
    array: replies ?? ([] as ForumCommentsType[]),
    size: totalRepliesDisplay,
  });

  // State to manage visibility toggles for replies by their id and visibility status
  const [openReplies, setOpenReplies] = useState<{ [key: string]: boolean }>(
    {},
  );

  // State to manage visibility toggles for entire reply section
  const [hideReplies, setHideReplies] = useState(false);

  // Show/Hide entire reply section
  const toggleReply = () => {
    if (!openReplies[0]) {
      // if initial replies section is not expanded then the initial set of replies are displayed
      toggelFunction({ id: '0', addToggleData: setOpenReplies });
      // the replies section is expanded
      setHideReplies(false);
    } else {
      // if already expanded then simply toggle the section
      setHideReplies(!hideReplies);
    }
  };

  const [currentImage, setCurrentImage] = useState('');
  const { isOpen, onClose, onOpen } = useDisclosure();
  const previewImage = (image: string) => {
    setCurrentImage(image);
    onOpen();
  };
  return (
    <VStack width={'100%'} alignItems={'start'}>
      {Number(totalReplies) > 0 && (
        <HStack gap={4}>
          <Text fontSize={'sm'} fontWeight={500} color={'secondary.500'}>
            {totalReplies} Replies
          </Text>
          {/* Button to toggle entire reply section */}
          <Box
            cursor={'pointer'}
            color={'secondary.500'}
            fontSize={'sm'}
            p={0}
            fontWeight={500}
            onClick={toggleReply}
          >
            {!openReplies[0] || hideReplies ? 'Show Replies' : 'Hide Replies'}
          </Box>
        </HStack>
      )}
      {/* Component to toggle the entire reply section visibility */}
      <Collapse
        in={!hideReplies}
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {' '}
        {/* Component to toggle visibility of divided replies subarrays */}
        {/* Displays a defined number(6) of replies with each expansion */}
        {collapsableReplies?.map((replyStack, index) => (
          <Collapse
            key={index}
            in={openReplies[index]}
            style={{ width: '100%', display: 'flex' }}
            transition={{ enter: { duration: 0.7 }, exit: { duration: 0.2 } }}
            animateOpacity
          >
            <VStack gap={4} width={'100%'} alignItems={'start'}>
              {replyStack?.map(
                ({
                  id,
                  full_name,
                  created_at,
                  profile_picture,
                  text_content,
                  has_liked,
                  like_count,
                  image,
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
                                isOpen={isOpen}
                                onOpen={onOpen}
                                onClose={onClose}
                              />
                            </>
                          )}
                        </VStack>
                        <HStack>
                          <LikeComment
                            liked={has_liked}
                            likesCount={like_count ?? 0}
                            entityType="comment"
                            id={id}
                            type="reply"
                            forumId={forumId}
                            parentId={commentId}
                          />
                          <Report
                            entityType="comment"
                            id={id}
                            forumId={forumId}
                            isEditable={editable}
                            type="reply"
                            parentId={commentId}
                          />
                        </HStack>
                      </VStack>
                    </HStack>
                  </VStack>
                ),
              )}
              {/* Show replies of custom defined length(6) */}
              {!openReplies[index + 1] &&
                index < collapsableReplies.length - 1 && (
                  <Box
                    cursor={'pointer'}
                    color={'secondary.500'}
                    fontSize={'sm'}
                    p={0}
                    fontWeight={500}
                    onClick={() =>
                      toggelFunction({
                        id: `${index + 1}`,
                        addToggleData: setOpenReplies,
                      })
                    }
                  >
                    Show More
                  </Box>
                )}
            </VStack>
          </Collapse>
        ))}
      </Collapse>
    </VStack>
  );
};
