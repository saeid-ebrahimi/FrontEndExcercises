import api from "../../api/apiV2";
import type { TAbortConfig } from "../type";

const URLS = {
  getMeal: "search.php",
};

export const searchMeals = (
  query: string,
  config: TAbortConfig,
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
