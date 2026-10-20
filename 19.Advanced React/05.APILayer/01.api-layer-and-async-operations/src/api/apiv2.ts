import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
} from "axios";

const axiosParams = {
  baseURL: "http://localhost:8080",
};

type TAbortConfig = {
  abort?: (
    cancel: (message?: string) => void,
  ) => void;
};

export const didAbort = (error: Error) =>
  axios.isCancel(error) && { aborted: true };

const getCancelSource = () =>
  axios.CancelToken.source();

export const isApiError = (
  error: Error | AxiosError,
) => axios.isAxiosError(error);

const axiosInstance = axios.create(axiosParams);

type TRequestConfig = AxiosRequestConfig &
  TAbortConfig;

const withAbort = <TArgs extends unknown[], T>(
  fn: (
    ...args: TArgs
  ) => Promise<AxiosResponse<T>>,
) => {
  const executer = async (...args: TArgs) => {
    const lastArg = args[args.length - 1];

    if (!lastArg || typeof lastArg !== "object") {
      return fn(...args);
    }

    const originalConfig =
      lastArg as TRequestConfig;
    const { abort, ...config } = originalConfig;
    if (typeof abort === "function") {
      const { cancel, token } = getCancelSource();
      config.cancelToken = token;
      abort(cancel);
    }
    try {
      if (args.length > 2) {
        const [url, body] = args;
        return await fn(
          ...([url, body, config] as TArgs),
        );
      } else {
        const [url] = args;
        return await fn(
          ...([url, config] as TArgs),
        );
      }
    } catch (error) {
      type TError = Error & { aborted?: boolean };
      if (didAbort(error as TError)) {
        (error as TError).aborted = true;
      }
      throw error;
    }
  };
  return executer;
};

const api = (instance: AxiosInstance) => {
  return {
    get: (
      url: string,
      config: AxiosRequestConfig = {},
    ) =>
      withAbort(() => instance.get(url, config)),
    delete: (
      url: string,
      config: AxiosRequestConfig = {},
    ) =>
      withAbort(() =>
        instance.delete(url, config),
      ),
    post: (
      url: string,
      body?: unknown,
      config: AxiosRequestConfig = {},
    ) =>
      withAbort(() =>
        instance.post(url, body, config),
      ),
    patch: (
      url: string,
      body?: unknown,
      config: AxiosRequestConfig = {},
    ) =>
      withAbort(() =>
        instance.patch(url, body, config),
      ),
    put: (
      url: string,
      body?: unknown,
      config: AxiosRequestConfig = {},
    ) =>
      withAbort(() =>
        instance.put(url, body, config),
      ),
  };
};
export default api(axiosInstance);
