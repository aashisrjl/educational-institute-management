import { useRemoveBookmarkQuery } from '@eduPlatform/features/Bookmark';
import { useAddBookmarkQuery } from '../query';

export const useBookmarkClick = ({
  bookmarks,
  setBookMarks,
}: {
  bookmarks: Record<number, number>;
  setBookMarks: React.Dispatch<React.SetStateAction<Record<number, number>>>;
}) => {
  const { mutateAsync: addToBookmark } = useAddBookmarkQuery();
  const { mutateAsync: removeFromBookmark } = useRemoveBookmarkQuery();
  const onBookmarkClick = async (questionId: number) => {
    const quesitonOBJ = bookmarks[questionId];
    if (!quesitonOBJ) {
      const { data } = await addToBookmark({ question: questionId });

      setBookMarks((prev) => ({
        ...prev,
        [questionId]: data?.data?.id,
      }));
    } else {
      await removeFromBookmark(quesitonOBJ);
      setBookMarks((prev) => ({
        ...Object.fromEntries(
          Object.entries(prev).filter(([, value]) => value !== quesitonOBJ),
        ),
      }));
    }
  };
  return { onBookmarkClick };
};
