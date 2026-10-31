import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
} from "axios";
import type { TRequestConfig } from "../meal";

const axiosParams = {
  baseURL: "http://localhost:8080",
};

export const didAbort = (error: Error) =>
  axios.isCancel(error) && { aborted: true };

const getCancelSource = () =>
  axios.CancelToken.source();

export const isApiError = (
  error: Error | AxiosError,
) => axios.isAxiosError(error);

const axiosInstance = axios.create(axiosParams);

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

// const withLogging = async (promise) => {
//   promise.catch((error) => {
//     if (!process.env.REACT_APP_DEBUG_API)
//       throw error;

//     if (error.response) {
//       console.log(error.response.data);
//       console.log(error.response.status);
//       console.log(error.response.headers);
//     } else if (error.request) {
//       console.log(error.request);
//     } else {
//       console.log("Error:", error.message);
//     }
//     console.log(error.config);
//     throw error;
//   });
// };

const withLogging = <T>(
  promise: Promise<AxiosResponse<T>>,
): Promise<AxiosResponse<T>> => {
  return promise.catch((error: unknown) => {
    //@ts-expect-error: cannot find process
    if (!process.env.REACT_APP_DEBUG_API) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
        console.log(error.response.headers);
      } else if (error.request) {
        console.log(error.request);
      } else {
        console.log("Error:", error.message);
      }

      console.log(error.config);
    } else {
      console.log("Error:", error);
    }

    throw error;
  });
};

// const api = (instance: AxiosInstance) => {
//   return {
//     get: (
//       url: string,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withLogging(
//         withAbort(() =>
//           instance.get(url, config),
//         ),
//       ),
//     delete: (
//       url: string,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withLogging(
//         withAbort(() =>
//           instance.delete(url, config),
//         ),
//       ),
//     post: (
//       url: string,
//       body?: unknown,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withLogging(
//         withAbort(() =>
//           instance.post(url, body, config),
//         ),
//       ),
//     patch: (
//       url: string,
//       body?: unknown,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withLogging(
//         withAbort(() =>
//           instance.patch(url, body, config),
//         ),
//       ),
//     put: (
//       url: string,
//       body?: unknown,
//       config: AxiosRequestConfig = {},
//     ) =>
//       withLogging(
//         withAbort(() =>
//           instance.put(url, body, config),
//         ),
//       ),
//   };
// };

const api = (instance: AxiosInstance) => {
  return {
    get: (
      url: string,
      config: TRequestConfig = {},
    ) =>
      withLogging(
        withAbort(instance.get)(url, config),
      ),

    delete: (
      url: string,
      config: TRequestConfig = {},
    ) =>
      withLogging(
        withAbort(instance.delete)(url, config),
      ),

    post: (
      url: string,
      body?: unknown,
      config: TRequestConfig = {},
    ) =>
      withLogging(
        withAbort(instance.post)(
          url,
          body,
          config,
        ),
      ),

    patch: (
      url: string,
      body?: unknown,
      config: TRequestConfig = {},
    ) =>
      withLogging(
        withAbort(instance.patch)(
          url,
          body,
          config,
        ),
      ),

    put: (
      url: string,
      body?: unknown,
      config: TRequestConfig = {},
    ) =>
      withLogging(
        withAbort(instance.put)(
          url,
          body,
          config,
        ),
      ),
  };
};
export default api(axiosInstance);
