import { Path, UseFormWatch } from 'react-hook-form';

export const resetNestedValues = <
  T extends Record<string, Record<string, boolean> | string>,
>(
  initialValues: T,
  watchMethod: UseFormWatch<T>,
): T => {
  const resetValues = Object.keys(initialValues).reduce<T>((acc, key) => {
    const keyTyped = key as keyof T;
    const values = watchMethod(key as Path<T>) || {};

    if (typeof values === 'object' && !Array.isArray(values)) {
      (acc[keyTyped] as Record<string, boolean>) = Object.keys(values).reduce(
        (nestedAcc, innerKey) => {
          nestedAcc[innerKey] = false;
          return nestedAcc;
        },
        {} as Record<string, boolean>,
      );
    } else {
      (acc[keyTyped] as string) = '';
    }

    return acc;
  }, {} as T);

  return resetValues;
};
