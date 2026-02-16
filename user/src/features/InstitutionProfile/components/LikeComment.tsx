import { Button, Flex, Text } from '@chakra-ui/react';
import { LikeFilled, LikeIcon } from '@eduPlatform/assets/svg';
import { useState } from 'react';
import { useLikeComment } from '../hooks/query/useInstitutionForum';

type LikeCommentProps = {
  liked: boolean;
  type: 'comment' | 'reply';
  entityType: 'comment';
  id: number;
  likesCount?: number;
  parentId?: number;
  forumId: number;
};

export const LikeComment = ({
  liked,
  type,
  entityType,
  id,
  likesCount,
  parentId,
  forumId,
}: LikeCommentProps) => {
  const [isLiked, setLiked] = useState(liked);
  const { mutateAsync: likeForum } = useLikeComment();
  const onLike = async () => {
    const params = {
      entity_id: id,
      entity_type: entityType,
      type,
      parentId,
      forumId,
    };
    await likeForum(params);
    setLiked(!isLiked);
  };

  return (
    <Button
      variant={'ghost'}
      color={'gray.500'}
      fontSize={'sm'}
      p={0}
      gap={0}
      leftIcon={isLiked ? <LikeFilled /> : <LikeIcon />}
      h={4}
      onClick={onLike}
    >
      <Flex width={10}>
        <Text>
          {likesCount ? `${likesCount} likes` : isLiked ? 'Liked' : 'Like'}
        </Text>
      </Flex>
    </Button>
  );
};
