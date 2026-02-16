import { useRemoveInstitutionBookmark } from '@eduPlatform/features/Bookmark';
import { useAddInstitutionBookmark } from '../query/useAddInstitutionBookmarks';

export const useInstitutionBookmarkForm = ({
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
    setBookmarkId(data?.data?.id);
  };
};
