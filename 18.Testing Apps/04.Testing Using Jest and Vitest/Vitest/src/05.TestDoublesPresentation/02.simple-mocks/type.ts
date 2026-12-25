export type TComment = {
  content: string;
};

export type TPost = {
  content: string;
  id: string;
  user: string;
  comments?: TComment[];
};
