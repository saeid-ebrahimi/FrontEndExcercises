type ObjectType = {
  key1: 1;
  key2: 2;
};

type result = keyof ObjectType;

const test: result = "key1";

type Obj = {
  0: "I am 0";
  1: "I am 1";
  p0: "c";
  p1: "d";
};

type test0 = Obj["1"];
type test1 = Obj[0];

const testValue: test1 = "I am 0";

type ObjectType2 = {
  a: "A";
  b: "B";
  c: number;
};

type res = ObjectType2[keyof ObjectType2];

type set1 = "a" | "b" | "c";
type set2 = "b" | "c" | "d";

type UnionType = set1 | set2;
type IntersectionType = set1 & set2;

type CanAcceptProp<ComponentProps, Prop> =
  Prop extends keyof ComponentProps
    ? true
    : false;

type ButtonProps = {
  type: "small" | "medium" | "large";
  color: "red" | "blue" | "green";
};

type CanButtonAcceptColor = CanAcceptProp<
  ButtonProps,
  "color"
>;
type CanButtonAcceptIcon = CanAcceptProp<
  ButtonProps,
  "icon"
>;

type ObjectType3 = {
  [k in "a" | "b" | "c"]: number;
};

type mask = {
  [K in keyof ObjectType]: boolean;
};

type newType = Pick<ObjectType2, "a">;
type newType2 = Omit<ObjectType2, "a">;
