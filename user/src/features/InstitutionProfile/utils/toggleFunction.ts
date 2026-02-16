// function to toggle the visibility of items of particular id and updating react state
export const toggelFunction = ({
  id,
  addToggleData,
}: {
  id: string;
  addToggleData: React.Dispatch<
    React.SetStateAction<{
      [key: string]: boolean;
    }>
  >;
}) => {
  addToggleData((prev) => ({
    ...prev,
    [id]: !prev[id],
  }));
};
