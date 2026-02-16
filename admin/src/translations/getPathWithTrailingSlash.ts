import { generatePath, Params } from "react-router-dom";

export const pathWithTrailingSlash = (
  originalPath: string,
  params?: { [key in string]: string | null }
) => {
  return generatePath(originalPath, params as Params<string>).replace(
    /\/?(\?|#|$)/,
    "/$1"
  );
};
