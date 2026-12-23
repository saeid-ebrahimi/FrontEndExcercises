export type TPost = {
  content: string;
  id: string;
  user: string;
  likesBy?: string[];
};

export type TComment = {
  content: string;
};
