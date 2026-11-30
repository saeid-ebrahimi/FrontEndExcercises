type Linked<T> = {
  value: T;
  next?: Linked<T>;
};

const TextLinked: Linked<string> = {
  value: "first",
  next: {
    value: "second",
  },
};

const buildLink = <T>(value: T): Linked<T> => ({
  value,
});

const stringLink = buildLink("Hello");
