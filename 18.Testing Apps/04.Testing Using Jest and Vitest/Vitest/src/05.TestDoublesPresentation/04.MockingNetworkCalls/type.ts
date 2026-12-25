export type TPost = {
  content: string;
  id: string;
  user: string;
  comments?: string[];
};

export type TComment = {
  content: string;
};
