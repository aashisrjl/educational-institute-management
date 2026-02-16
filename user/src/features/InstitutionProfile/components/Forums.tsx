import {
  Avatar,
  Box,
  Button,
  HStack,
  Image,
  Spinner,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ImagePreview } from '@eduPlatform/components/ImagePreview';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { formatDistanceToNow } from 'date-fns';
import { useEffect, useState } from 'react';
import { forumPagesize } from '../constants';
import { Comments } from './Comments';
import { useGetForumQuestion } from '../hooks/query/useInstitutionForum';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { InstitutionParamsType } from '../types';
import { useForumStore } from '../store/useForumStore';
import { AddToDoubts } from './AddToDoubts';
import { colors } from '@eduPlatform/theme';
import { ROUTES } from '@eduPlatform/routes/routes.constant';

export const Forums = ({ isMyDoubts }: { isMyDoubts?: boolean }) => {
  const params = useParams<InstitutionParamsType>();
  const [currentPage, setCurrentPage] = useState(0);
  const { addCommentCount, addLikeCount, likeCount } = useForumStore();
  const {
    data: forumQuestions,
    isLoading,
    isFetching,
  } = useGetForumQuestion({
    currentPage: currentPage + 1,
    entity_type: params?.entity_type,
    slug: params?.slug,
    isMyDoubts,
  });

  const [currentImage, setCurrentImage] = useState('');
  const { isOpen, onClose, onOpen } = useDisclosure();
  const previewImage = (image: string) => {
    setCurrentImage(image);
    onOpen();
  };

  useEffect(() => {
    if (forumQuestions?.results) {
      const commentCounts = forumQuestions.results.reduce((acc, current) => {
        return { ...acc, [current.id]: current.total_comments };
      }, {});
      const likeCounts = forumQuestions.results.reduce((acc, current) => {
        return { ...acc, [current.id]: current.like_count };
      }, {});
      addCommentCount(commentCounts);
      addLikeCount(likeCounts);
    }
  }, [forumQuestions, isFetching]);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const viewMyDoubts = () => {
    navigate(ROUTES.PROTECTED.generateFullPath('MY_DOUBTS'));
  };

  return (
    <VStack
      width={'100%'}
      flex={1}
      gap={6}
      shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
      p={6}
      rounded={'lg'}
    >
      <HStack width={'100%'} justifyContent={'space-between'}>
        <Text fontSize={'lg'} fontWeight={'bold'}>
          {pathname === ROUTES.PROTECTED.generateFullPath('FORUMS')
            ? 'User Forums'
            : pathname === ROUTES.PROTECTED.generateFullPath('MY_DOUBTS')
              ? 'My Doubts'
              : 'Institution Forums'}
        </Text>
        {pathname !== ROUTES.PROTECTED.generateFullPath('MY_DOUBTS') && (
          <Button
            px={4}
            variant={'secondary'}
            fontSize={'sm'}
            onClick={viewMyDoubts}
          >
            My Doubts
          </Button>
        )}
      </HStack>
      <ScrollToTop state={currentPage} />
      <VStack flex={'55%'} width={'100%'} gap={6}>
        {isLoading ? (
          <Spinner />
        ) : !forumQuestions?.results?.length ? (
          <NotFound />
        ) : (
          forumQuestions?.results?.map(
            ({
              id,
              question_text,
              created_at,
              full_name,
              profile_picture,
              image,
              has_liked,
              bookmark_id,
              editable,
            }) => (
              <VStack
                alignItems={'start'}
                borderRadius={'8px'}
                borderWidth={1}
                borderColor={'gray.200'}
                p={6}
                gap={4}
                key={id}
                width={'100%'}
              >
                <HStack
                  width={'100%'}
                  justifyContent={'space-between'}
                  flexDirection={{ base: 'column', sm: 'row' }}
                  alignItems={'start'}
                >
                  <HStack width={'100%'} gap={4}>
                    <Avatar src={imagePath(profile_picture)} name={full_name} />
                    <VStack alignItems={'start'} gap={0}>
                      <Text fontWeight={500}>{full_name}</Text>
                      <Text fontSize={'sm'} color={'gray.500'}>
                        {formatDistanceToNow(new Date(created_at ?? ''), {
                          addSuffix: true,
                        })}
                      </Text>
                    </VStack>
                  </HStack>
                  <AddToDoubts id={id} bookmarkId={bookmark_id} />
                </HStack>
                <Text fontSize={'lg'} fontWeight={600} wordBreak={'break-word'}>
                  {question_text}
                </Text>
                {image && (
                  <>
                    <Box
                      cursor={'pointer'}
                      onClick={() => previewImage(imagePath(image ?? ''))}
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

                <Comments
                  forumId={id}
                  hasLiked={has_liked}
                  forumEditable={editable}
                  likeCount={likeCount[id]}
                />
              </VStack>
            ),
          )
        )}
      </VStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(forumQuestions?.totalCount ?? 0) / forumPagesize}
        setOnClick={setCurrentPage}
      />
    </VStack>
  );
};
