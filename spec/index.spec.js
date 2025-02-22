const { capitalizeTextFirstChar, createArray, random } = require("../lab1.js");

// console.log(capitalizeTextFirstChar('sondos'));
// suite
describe("test capitalizeTextFirstChar", () => {
  // test case 1
  it("function takes a string it will return type to be a string", () => {
    const result = capitalizeTextFirstChar("test capitalizeTextFirst");
    expect(typeof result).toBe("string");
  });
  // test case 2
  it("the function takes a string and return it after capitalize it", () => {
    expect(capitalizeTextFirstChar("sondos")).toBe("Sondos");
  });
  // test case 3
  it("capitalizeTextFirstChar throws Error if not text", () => {
    expect(() => capitalizeTextFirstChar(5)).toThrow();
  });
});

describe("createArray function", () => {
  // test case 1
  it("the return value of type array", () => {
    const result = createArray(5);

    expect(result).toEqual(jasmine.any(Array));
  });
  // test case 2
  it("if we pass 2 it will return array of length 2 and test it includes 1", () => {
    const result = createArray(2);

    expect(result).toHaveSize(2);
    expect(result).toContain(1);
  });
  // test case 3
  it("if we pass 3 it will return array of length 3 and test it doesn't include 3", () => {
    const result = createArray(3);
    expect(result).toHaveSize(3);
    expect(result).not.toContain(3);
  });
});

describe("random function", () => {
  // test case 1
  it("the return value is a number", () => {
    const res = random(2, 9);
    expect(res).toEqual(jasmine.any(Number));
  });
  // test case 2
  it("if we pass 5,7 it will return a number >= 5 and <= 7", () => {
    const res = random(5, 7);
    expect(res).toBeGreaterThanOrEqual(5);
    expect(res).toBeLessThanOrEqual(7);
  });
  // test case 3
  it("if we pass one parameter it will return NaN", () => {
    expect(random(1)).toBeNaN();
  });
});
