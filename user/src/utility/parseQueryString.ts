export const parseQueryString = (queryString?: string) => {
  if (queryString) {
    const params = queryString.replace('?', '').split('&');

    const keyValuePairs = params.reduce(
      (prev: Record<string, string>, current) => {
        const [key, value] = current.split('=');
        if (key && value) {
          prev[key] = value;
        }
        return prev;
      },
      {},
    );

    return keyValuePairs;
  }
};

export const extractBooleanParams = (
  searchParams: URLSearchParams,
  keys: string[],
) => {
  return keys.reduce(
    (acc, key) => {
      const values = searchParams.get(key)?.split(',') || [];
      acc[key] = values.reduce((obj: Record<string, boolean>, value) => {
        obj[value] = true;
        return obj;
      }, {});
      return acc;
    },
    {} as Record<string, Record<string, boolean>>,
  );
};

export const multipleParams = (
  searchValues: Record<string, Record<string, boolean> | string>,
) => {
  if (!searchValues || typeof searchValues !== 'object') return '';

  const buildQueryParam = (key: string, values: string | string[]) =>
    Array.isArray(values)
      ? values.length
        ? `${key}=${values.map(encodeURIComponent).join(',')}`
        : null
      : values !== ''
        ? `${key}=${encodeURIComponent(values)}`
        : null;

  return Object.entries(searchValues)
    .map(([key, value]) => {
      if (typeof value === 'object' && value !== null) {
        const selectedKeys = Object.keys(value).filter((k) => value[k]);
        return selectedKeys.length ? buildQueryParam(key, selectedKeys) : null;
      }
      return value !== '' ? buildQueryParam(key, value) : null;
    })
    .filter(Boolean)
    .join('&');
};
