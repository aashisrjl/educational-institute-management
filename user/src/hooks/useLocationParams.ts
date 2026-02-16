import { useLocation } from 'react-router-dom';

// 'index' in the params refers to the position (place value) of the segment in the URL path.
// 'key' in the params refers to name of key in parameter

// Extract parameters from the URL path based on the provided keys and indices.
export const useLocationParams = <Type>(
  params: { key: keyof Type; index: number }[],
): Partial<Record<keyof Type, string>> => {
  const path = useLocation().pathname.replace('/', '').split('/');
  return params.reduce((acc: Partial<Record<keyof Type, string>>, current) => {
    acc[current.key] = path[current.index] || '';
    return acc;
  }, {});
};
