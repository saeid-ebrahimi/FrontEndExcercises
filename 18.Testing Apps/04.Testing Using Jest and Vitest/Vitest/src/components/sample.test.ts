// describe has all methods and properties that it has
describe("Sample Component Test Suite", () => {
  it("should render component", () => {});
  it("should clear form on submit", () => {});
  it("should delete row on delete button pressed", () => {});
  it.skip(`should skip this`, () => {});
  //   it.arguments();
  //   it.aroundAll();
  //   it.aroundEach();
  it.describe("handling error", () => {
    it.afterAll(() => {}); // same as afterAll
    afterAll(() => {});

    //   it.beforeAll(); // same as beforeAll
    beforeAll(() => {});

    // it.beforeEach(() => {}); // same as beforeEach
    beforeEach(() => {});

    it("should show message on not found error", () => {});

    it("should show message on unknown error", () => {});

    it("should show message on not authorized error", () => {});
  });

  it.concurrent("test 1", async () => {
    await new Promise((resolve) =>
      setTimeout(resolve, 100),
    );
    expect(1 + 1).toBe(2);
  });

  it.concurrent("test 2", async () => {
    await new Promise((resolve) =>
      setTimeout(resolve, 100),
    );
    expect(2 + 2).toBe(4);
  });
  //  it.caller(); // it's not used

  it.each([
    [1, 2, 3],
    [2, 3, 5],
    [5, 5, 10],
  ])(
    "adds %i and %i to get %i",
    (a, b, expected) => {
      expect(a + b).toBe(expected);
    },
  );
  //   it.extend();
  //   it.fails();

  //   it.fn();
  //   it.for;
  //   it.length;
  //   it.name;
  //   it.only();
  //   it.override;
  //   it.prototype;
  //   it.runIf();
  //   it.skip();
  //   it.skipIf(true)("conditional test", () => {});
  //   it.suite();

  it.todo(
    "should show error message on backend error",
    () => {},
  );
});
