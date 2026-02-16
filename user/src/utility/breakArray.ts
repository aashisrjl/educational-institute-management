export const breakArray = <ReturnType>({
  array,
  size,
}: {
  array: Array<ReturnType>;
  size: number;
}) => {
  const dividedArray = [];
  for (let i = 0; i < array.length; i += size) {
    dividedArray.push(array.slice(i, i + size));
  }
  return dividedArray;
};
