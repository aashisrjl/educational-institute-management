import { Button } from '@chakra-ui/react';
import { AddCircle, TickCircle } from '@eduPlatform/assets/svg';
import { useState } from 'react';
import { useAddToDoubts } from '../hooks/query/useAddToDoubts';

type AddToDoubtsType = {
  bookmarkId?: number;
  id: number;
};

export const AddToDoubts = ({ bookmarkId, id }: AddToDoubtsType) => {
  const [bookmark, setBookmarkId] = useState(bookmarkId);
  const addToDoubts = useAddToDoubts({
    college_id: id,
    bookmark_id: bookmark,
    setBookmarkId,
    entity_type: 'forum',
  });
  return (
    <Button
      variant={'ghost'}
      color={'secondary.500'}
      leftIcon={bookmark ? <TickCircle width={16} /> : <AddCircle width={16} />}
      onClick={addToDoubts}
      fontSize={'sm'}
    >
      {bookmark ? 'Added to my doubts' : 'Add to my Doubts'}
    </Button>
  );
};
