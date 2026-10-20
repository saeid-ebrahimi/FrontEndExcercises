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

// const withAbort = <T>(
//   request: (
//     config: AxiosRequestConfig,
//   ) => Promise<AxiosResponse<T>>,
//   config: TAbortConfig = {},
// ) => {
//   const { abort, ...rest } = config;

//   const requestConfig: AxiosRequestConfig = rest;

//   if (typeof abort === "function") {
//     const { cancel, token } = getCancelSource();

//     requestConfig.cancelToken = token;
//     abort(cancel);
//   }

//   return request(requestConfig).catch(
//     (error: unknown) => {
//       if (
//         axios.isCancel(error) &&
//         error instanceof Error
//       ) {
//         (
//           error as Error & { aborted?: boolean }
//         ).aborted = true;
//       }

//       throw error;
//     },
//   );
// };

// const api = (instance: AxiosInstance) => {
//   return {
//     get: (
//       url: string,
//       config: AxiosRequestConfig = {},
//     ) => withAbort(instance.get(url, config)),
//     delete: (
//       url: string,
//       config: AxiosRequestConfig = {},
//     ) => withAbort(instance.delete(url, config)),
//     post: (
//       url: string,
//       body?: unknown,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withAbort(instance.post(url, body, config)),
//     patch: (
//       url: string,
//       body?: unknown,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withAbort(
//         instance.patch(url, body, config),
//       ),
//     put: (
//       url: string,
//       body?: unknown,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withAbort(instance.put(url, body, config)),
//   };
// };

// const api = (instance: AxiosInstance) => ({
//   get: <T = unknown>(
//     url: string,
//     config: TAbortConfig = {},
//   ) =>
//     withAbort(
//       (requestConfig) =>
//         instance.get<T>(url, requestConfig),
//       config,
//     ),

//   delete: <T = unknown>(
//     url: string,
//     config: TAbortConfig = {},
//   ) =>
//     withAbort<T>(
//       (requestConfig) =>
//         instance.delete<T>(url, requestConfig),
//       config,
//     ),

//   post: <T = unknown>(
//     url: string,
//     body?: unknown,
//     config: TAbortConfig = {},
//   ) =>
//     withAbort<T>(
//       (requestConfig) =>
//         instance.post<T>(
//           url,
//           body,
//           requestConfig,
//         ),
//       config,
//     ),

//   patch: <T = unknown>(
//     url: string,
//     body?: unknown,
//     config: TAbortConfig = {},
//   ) =>
//     withAbort<T>(
//       (requestConfig) =>
//         instance.patch<T>(
//           url,
//           body,
//           requestConfig,
//         ),
//       config,
//     ),

//   put: <T = unknown>(
//     url: string,
//     body?: unknown,
//     config: TAbortConfig = {},
//   ) =>
//     withAbort<T>(
//       (requestConfig) =>
//         instance.put<T>(url, body, requestConfig),
//       config,
//     ),
// });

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
