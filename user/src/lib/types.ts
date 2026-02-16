export type HTTPCLIENT_ERROR_TYPE<ErrorObject> = {
  response: {
    data: {
      message: string;
      errors: Array<ErrorObject>;
    };
    status: number;
  };
};

export type NonFieldErrorType = {
  non_field_errors: string;
};
