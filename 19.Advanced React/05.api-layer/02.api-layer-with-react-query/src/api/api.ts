import axios, { AxiosInstance } from "axios";
import {
  ApiClient,
  CustomAxiosRequestConfig,
} from "./types";

const axiosParams = {
  baseURL:
    process.env.NODE_ENV === "development"
      ? "http://localhost:9000/"
      : "/",
};

const axiosInstance: AxiosInstance =
  axios.create(axiosParams);

export const didAbort = (
  error: unknown,
): { aborted: true } | false =>
  axios.isCancel(error)
    ? { aborted: true }
    : false;

export const isApiError = (
  error: unknown,
): boolean => axios.isAxiosError(error);

const withAbort = <
  T extends (...args: any[]) => Promise<any>,
>(
  fn: T,
) => {
  const executor = async (
    ...args: Parameters<T>
  ): Promise<Awaited<ReturnType<T>>> => {
    const originalConfig = args[
      args.length - 1
    ] as CustomAxiosRequestConfig | undefined;
    const { abort, ...config } =
      originalConfig || {};

    if (typeof abort === "function") {
      const controller = new AbortController();
      config.signal = controller.signal;
      abort(() => controller.abort());
    }

    // Replace the last argument with the sanitized config
    const updatedArgs = [...args];
    updatedArgs[updatedArgs.length - 1] = config;

    try {
      return await fn(...updatedArgs);
    } catch (error: any) {
      if (didAbort(error)) {
        error.aborted = true;
      }
      throw error;
    }
  };

  return executor as T;
};

export const withLogger = async <T>(
  promise: Promise<T>,
): Promise<T> =>
  promise.catch((error) => {
    if (!process.env.REACT_APP_DEBUG_API)
      throw error;

    if (error.response) {
      console.log(error.response.data);
      console.log(error.response.status);
      console.log(error.response.headers);
    } else if (error.request) {
      console.log(error.request);
    } else {
      console.log("Error", error.message);
    }
    console.log(error.config);
    throw error;
  });

const api = (
  instance: AxiosInstance,
): ApiClient => {
  return {
    get: (url, config = {}) =>
      withLogger(
        withAbort(instance.get)(url, config),
      ),
    delete: (url, config = {}) =>
      withLogger(
        withAbort(instance.delete)(url, config),
      ),
    post: (url, body, config = {}) =>
      withLogger(
        withAbort(instance.post)(
          url,
          body,
          config,
        ),
      ),
    patch: (url, body, config = {}) =>
      withLogger(
        withAbort(instance.patch)(
          url,
          body,
          config,
        ),
      ),
    put: (url, body, config = {}) =>
      withLogger(
        withAbort(instance.put)(
          url,
          body,
          config,
        ),
      ),
  };
};

export default api(axiosInstance);
