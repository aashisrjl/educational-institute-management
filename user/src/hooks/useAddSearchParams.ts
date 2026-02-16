import { useLocation, useSearchParams } from 'react-router-dom';

export const useAddSearchParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const addSearchParams = (data: Record<string, unknown>) => {
    if (data && typeof data === 'object') {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      Object.keys(data).forEach((key) => {
        const value = data[key as keyof typeof data];
        if (value !== undefined && value !== null && value !== '') {
          newSearchParams.set(key, String(value));
        }
      });
      setSearchParams(newSearchParams, { state: location.state });
    }
  };

  const deleteSearchParams = (key: string) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.delete(key);
    setSearchParams(newSearchParams, { state: location.state });
  };

  return { addSearchParams, deleteSearchParams };
};
