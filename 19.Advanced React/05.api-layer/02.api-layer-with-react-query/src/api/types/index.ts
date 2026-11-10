import type {
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";

export interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  abort?: (cancel: () => void) => void;
}

export type AxiosMethodFn = <
  T = any,
  R = AxiosResponse<T>,
  D = any,
>(
  url: string,
  ...args: any[]
) => Promise<R>;

export interface ApiClient {
  get: <T = any>(
    url: string,
    config?: CustomAxiosRequestConfig,
  ) => Promise<AxiosResponse<T>>;
  delete: <T = any>(
    url: string,
    config?: CustomAxiosRequestConfig,
  ) => Promise<AxiosResponse<T>>;
  post: <T = any>(
    url: string,
    body?: any,
    config?: CustomAxiosRequestConfig,
  ) => Promise<AxiosResponse<T>>;
  patch: <T = any>(
    url: string,
    body?: any,
    config?: CustomAxiosRequestConfig,
  ) => Promise<AxiosResponse<T>>;
  put: <T = any>(
    url: string,
    body?: any,
    config?: CustomAxiosRequestConfig,
  ) => Promise<AxiosResponse<T>>;
}

export interface Quote {
  id: number;
  quote: string;
  author: string;
}
