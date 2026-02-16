import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';

const responseError = <ErrorType>(error: HTTPCLIENT_ERROR_TYPE<ErrorType>) => {
  if (error) {
    const [errorObject] = error.response.data.errors;
    if (errorObject) {
      for (const key in errorObject) {
        const message =
          errorObject[key as keyof ErrorType] ||
          'Something is wrong please try again';
        return message;
      }
    } else {
      const message =
        error.response.data.message || 'Something is wrong please try again';
      return message;
    }
  }
  return 'Something is wrong please try again';
};

export const ErrorMessage = { responseError };
