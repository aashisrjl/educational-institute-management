import { Button, Flex, Text } from '@chakra-ui/react';
import { LikeFilled, LikeIcon } from '@eduPlatform/assets/svg';
import { useState } from 'react';
import { useLikeForum } from '../hooks/query/useInstitutionForum';
import { useForumStore } from '../store/useForumStore';

type LikeForumProps = {
  liked: boolean;
  entityType: 'forum';
  id: number;
  likesCount?: number;
};

export const LikeForum = ({
  liked,
  entityType,
  id,
  likesCount,
}: LikeForumProps) => {
  const [isLiked, setLiked] = useState(liked);
  const { updateLikeCount } = useForumStore();
  const { mutateAsync: likeForum } = useLikeForum();
  const onLike = async () => {
    await likeForum({ entity_id: id, entity_type: entityType });
    updateLikeCount(id, isLiked);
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
          {likesCount
            ? `${likesCount} ${likesCount === 1 ? 'like' : 'likes'}`
            : isLiked
              ? 'Liked'
              : 'Like'}
        </Text>
      </Flex>
    </Button>
  );
};
