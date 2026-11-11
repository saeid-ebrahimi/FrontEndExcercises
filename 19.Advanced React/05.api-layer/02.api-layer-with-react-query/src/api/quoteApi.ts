import api from "./api";
import { Quote } from "./types";

export const fetchTopQuotes = (
  config = {},
): Promise<Quote[]> =>
  api
    .get("top_quotes", config)
    .then((res) => res.data.quotes);

export const postQuote = (
  quote: Omit<Quote, "id">,
) => api.post("", quote);

export const resetQuotes = () =>
  api.post("reset", {});

export const fetchQuoteByPage = (page: number) =>
  api
    .get("", { params: { page } })
    .then((res) => res.data);

export const fetchQuoteByCursor = (
  cursor: number,
) =>
  api
    .get("", { params: { cursor } })
    .then((res) => res.data);
