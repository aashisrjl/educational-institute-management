import { useRemoveInstitutionBookmark } from '@eduPlatform/features/Bookmark';
import { useAddInstitutionBookmark } from '../query/useAddInstitutionBookmarks';
import { useQueryClient } from '@tanstack/react-query';
import { FORUM_QUESTION_KEY } from '@eduPlatform/constants/queryKeys';

export const useAddToDoubts = ({
  entity_type,
  college_id,
  bookmark_id,
  setBookmarkId,
}: {
  entity_type: string;
  college_id: number;
  setBookmarkId: React.Dispatch<React.SetStateAction<number | undefined>>;
  bookmark_id?: number;
}) => {
  const { mutateAsync: addBookmark } = useAddInstitutionBookmark();
  const { mutateAsync: removeBookmark } = useRemoveInstitutionBookmark();
  const queryClient = useQueryClient();
  return async () => {
    const { data } = bookmark_id
      ? await removeBookmark({
          id: bookmark_id,
          entity_type,
        })
      : await addBookmark({
          id: college_id,
          entity_type,
        });
    queryClient.invalidateQueries({ queryKey: [FORUM_QUESTION_KEY] });
    setBookmarkId(data?.data?.id);
  };
};
