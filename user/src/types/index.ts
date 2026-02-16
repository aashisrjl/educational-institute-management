export type IAPIResponse<T> = {
  message: string;
  data: T;
};

export type IAPIPaginationResponse<T> = {
  count: number;
  page_count: number;
  next: string;
  previous: string;
  results: T;
  success: boolean;
};

export type IAPIPaginationResponseWithData<T> = {
  message: string;
  data: IAPIPaginationResponse<T>;
};

export type APIPaginationResponse<T> = {
  data: {
    count: number;
    page_count: number;
    next: string;
    previous: string;
    results: T;
    success: boolean;
  };
};

export type SVGProps = {
  color?: string;
  width?: string | number;
  height?: string;
};
