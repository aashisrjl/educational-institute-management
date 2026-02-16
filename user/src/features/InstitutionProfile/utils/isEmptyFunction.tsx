export const isEmpty = (object: object, key?: string): boolean => {
  if (Array.isArray(object)) {
    return (object as unknown[]).length === 0;
  } else {
    const value = object[key as keyof typeof object];
    if (Array.isArray(value)) {
      return (value as unknown[]).length === 0;
    } else if (value && typeof value === 'object') {
      return Object.keys(value).length === 0;
    }
    return true;
  }
};
