export type TPost = {
  content: string;
  id: string;
  user: string;
  comments?: TComment[];
};

export type TComment = {
  content: string;
};
