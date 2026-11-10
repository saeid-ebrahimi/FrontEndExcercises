import api from "./api";
import { Quote } from "./types";

export const fetchTopQuotes = (): Promise<
  Quote[]
> =>
  api
    .get("top_quotes")
    .then((res) => res.data.quotes);
