import api from "./api";
import { CustomAxiosRequestConfig } from "./types";

const URLS = {
  getMeal: "search.php",
};

export const searchMeals = (
  query: string,
  config?: CustomAxiosRequestConfig,
) => {
  return api
    .get(URLS.getMeal, {
      baseURL:
        "https://www.themealdb.com/api/json/v1/1/",
      params: {
        s: query,
      },
      ...config,
    })
    .then((res) => res.data.meals);
};
