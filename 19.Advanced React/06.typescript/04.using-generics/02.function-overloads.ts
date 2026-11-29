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
