import { generatePath, PathParam } from 'react-router-dom';

export const generate_routes = (base: string, path: string) => {
  const base_path = base.replace('*', '');
  return base_path + path;
};

export const pathWithTrailingSlash = (
  originalPath: string,
  params?: { [key in PathParam<string>]: string | null },
) => {
  return generatePath(originalPath, params).replace(/\/?(\?|#|$)/, '/$1');
};
