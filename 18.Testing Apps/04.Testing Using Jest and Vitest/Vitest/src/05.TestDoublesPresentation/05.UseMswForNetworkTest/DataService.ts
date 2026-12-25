import axios from "axios";
import type { TComment } from "./type";

const APP_URL = "http://localhost:4000";

export async function getCommentsForPostWithAxios(
  id: string,
): Promise<TComment[]> {
  const response = await axios.get<TComment[]>(
    `${APP_URL}/comments/${id}`,
    {
      params: {
        id,
      },
    },
  );
  return response.data;
}
