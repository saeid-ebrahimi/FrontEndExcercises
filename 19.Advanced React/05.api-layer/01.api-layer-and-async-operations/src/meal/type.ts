import type { AxiosRequestConfig } from "axios";

import { API_STATUS } from "./constants";

export type TUser = {
  id: number;
  name: string;
  email: string;
};

export type TApiStatus = keyof typeof API_STATUS;

export type TApiStatusFlagKey =
  `is${Capitalize<Lowercase<string>>}`;

export type TApiStatusFlags = {
  [K in TApiStatus as `is${Capitalize<Lowercase<K>>}`]: boolean;
};

export type TUseApiStatusReturn = {
  status: TApiStatus;
  setStatus: React.Dispatch<
    React.SetStateAction<TApiStatus>
  >;
} & TApiStatusFlags;

export type TAbortRef = {
  abort?: (message?: string) => void;
};

export type TMealItemProps = {
  odd: boolean;
};

export type TAbortConfig = {
  abort?: (
    cancel: (message?: string) => void,
  ) => void;
};
export type TRequestConfig = AxiosRequestConfig &
  TAbortConfig;

export type TMeal = {
  dateModified: string;
  idMeal: string;
  strArea: string;
  strCategory: string;
  strCountry: string;
  strCreativeCommonsConfirmed: string | null;
  strImageSource: string | null;
  strIngredient1: string;
  strIngredient2: string;
  strIngredient3: string;
  strIngredient4: string;
  strIngredient5: string;
  strIngredient6: string;
  strIngredient7: string;
  strIngredient8: string;
  strIngredient9: string;
  strIngredient10: string;
  strIngredient11: string;
  strIngredient12: string;
  strIngredient13: string;
  strIngredient14: string;
  strIngredient15: string;
  strIngredient16: string;
  strIngredient17: string;
  strIngredient18: string;
  strIngredient19: string;
  strIngredient20: string;
  strInstructions: string;
  strMeal: string;
  strMealAlternate: null;
  strMealThumb: "https://www.themealdb.com/images/media/meals/0s80wo1764374393.jpg";
  strMeasure1: string;
  strMeasure2: string;
  strMeasure3: string;
  strMeasure4: string;
  strMeasure5: string;
  strMeasure6: string;
  strMeasure7: string;
  strMeasure8: string;
  strMeasure9: string;
  strMeasure10: string;
  strMeasure11: string;
  strMeasure12: string;
  strMeasure13: string;
  strMeasure14: string;
  strMeasure15: string;
  strMeasure16: string;
  strMeasure17: string;
  strMeasure18: string;
  strMeasure19: string;
  strMeasure20: string;
  strSource: string;
  strTags: string | null;
  strYoutube: string;
};
