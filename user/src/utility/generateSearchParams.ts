import { URLSearchParamsInit, createSearchParams } from 'react-router-dom';

type Accumulator = {
  [key: string]: string | number;
};

export const generateSearchParams = (
  params: Record<string, string | number | undefined | null>,
) => {
  const result = Object.keys(params).reduce((prev: Accumulator, currentKey) => {
    prev[currentKey] = (
      params[currentKey as keyof typeof params] ?? ''
    ).toString();
    return prev;
  }, {});

  const searchParams = createSearchParams(
    result as URLSearchParamsInit,
  ).toString();
  return searchParams;
};
