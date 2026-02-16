export type PaginationProps = {
  pageCount: number;
  setOnClick: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
};
