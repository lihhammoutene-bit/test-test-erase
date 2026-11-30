import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello , Bob!' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });

  it.each([
    [12, "this is a number"], 
    [null, "this is a null value"], 
    [undefined, "undefined value "],
    [{name: "test one"}, "object passed"],
    [["bob", "mary"], "array passed"]
  ])("throws error %s, %s. Error message: ${ERROR_MESSAGES.striingError}" , 
    (input: unknown, _description: string) => { 
    expect (() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError);
});

//   it("throws an error if I don't pass a string", () => {
//     expect(() => sayHello(12)).toThrow(ERROR_MESSAGES.stringError);
//   });

//   it("throws when passed a boolean", () => {
//     expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError);
//   });

//   it("throws when passed null", () => {
//     expect(() => sayHello(null)).toThrow(ERROR_MESSAGES.stringError);
//   });

//   it("throws when passed no argument", () => {
//     expect(() => sayHello()).toThrow(ERROR_MESSAGES.stringError);
//   });

//   it("throws when passed an object", () => {
//     expect(() => sayHello({ name: "Bob" })).toThrow(ERROR_MESSAGES.stringError);
//   });
});
