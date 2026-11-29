type Book = {
  author: string;
  title: string;
  price: number;
};

type ActionTypes = `update-${keyof Book}`;

type Actions<T, K extends keyof T & string> = {
  type: `update-${K}`;
  payload: T[K];
};

type UpdateTitleAction = Actions<Book, "title">;
