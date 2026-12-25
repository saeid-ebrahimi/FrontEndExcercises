import axios from "axios";
import type { TComment } from "./type";

export const APP_URL = "http://localhost:4000";

export async function getCommentsForPostWithAxios(
  id: string,
): Promise<TComment[]> {
  const response = await axios.get<TComment[]>(
    `${APP_URL}/comments/${id}`);
  return response.data;
}
