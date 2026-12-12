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
  //   it.extend(); // to extend it function

  it.fails(
    "should fail because the bug still exists",
    () => {
      expect(2 + 2).toBe(5);
    },
  );

  //   it.fn(); // Use vi.fn() instead

  // Recommendation: Prefer it.for() in new code when you need test
  // context or concurrent snapshot assertions. Use it.each() for
  // straightforward parameterized tests.
  it.for([[1, 2, 3]])(
    "adds numbers",
    ([a, b, expected]) => {
      expect(a + b).toBe(expected);
    },
  );

  //   it.length; // Number of declared parameters in the function signature
  //   it.name; // Function name
  //   it.prototype; // Prototype object used when the function is called with new

  // it.only usage
  //   it.only() // Runs only the tests marked with .only in the relevant test run.
  it("test 1", () => {
    expect(true).toBe(true);
  });

  it.only("test 2", () => {
    expect(true).toBe(true);
  });

  it("test 3", () => {
    expect(true).toBe(true);
  });

  // Only test 2 executes.

  // Important
  //  Don't leave .only in committed code. Vitest can detect it and fail CI when allowOnly is disabled.

  //   it.override usage
  const test = it.extend({
    username: "John",
  });

  describe("User tests", () => {
    test.override({ username: "Alice" });

    test("should use overridden fixture", ({
      username,
    }) => {
      expect(username).toBe("Alice");
    });
  });

  // run if
  it.runIf(true)("production test", () => {
    expect(true).toBe(true);
  });

  //   it.skip();
  //   it.skipIf(true)("conditional test", () => {});
  //   it.suite(); // not use this use describe instead

  it.todo(
    "should show error message on backend error",
    () => {},
  );
});
