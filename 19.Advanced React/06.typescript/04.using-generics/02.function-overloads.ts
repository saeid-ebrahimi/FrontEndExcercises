type callback = (result: number) => void;
function add(
  a: number,
  b: number,
): Promise<number>;
function add(
  a: number,
  b: number,
  fn: callback,
): void;

function add(
  a: number,
  b: number,
  fn?: callback,
) {
  const result = a + b;
  if (fn) fn(result);
  else return Promise.resolve(result);
}

function add2(a: number): (b: number) => number;
function add2(a: number, b: number): number;
function add2(
  a: number,
  b?: number,
): number | ((b: number) => number) {
  if (b === undefined)
    return (b: number) => add2(a, b);
  return a + b;
}
