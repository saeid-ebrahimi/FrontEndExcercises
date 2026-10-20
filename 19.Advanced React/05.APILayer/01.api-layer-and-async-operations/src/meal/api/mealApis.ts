import type { AxiosRequestConfig } from "axios";
import api from "../../api/apiV2";

const URLS = {
  getMeal: "search.php",
};

export const searchMeals = (
  query: string,
  config: AxiosRequestConfig,
) => {
  return api.get(URLS.getMeal, {
    baseURL:
      "https://www.themealdb.com/api/json/v1/1",
    params: {
      s: query,
    },
    ...config,
  });
};
