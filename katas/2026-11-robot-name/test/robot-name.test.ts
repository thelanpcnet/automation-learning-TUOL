import { test, expect } from "@playwright/test";
import { Robot } from "../src/robot-name";

test.beforeEach(() => {
  Robot.releaseNames();
});

test.describe("name format", () => {
  test("two uppercase letters and three digits", () => {
    expect(new Robot().name).toMatch(/^[A-Z]{2}\d{3}$/);
  });
  test("the name stays the same when read again", () => {
    const robot = new Robot();
    expect(robot.name).toBe(robot.name);
  });
});

test.describe("reset", () => {
  test("reset gives a new name in the same format", () => {
    const robot = new Robot();
    const first = robot.name;
    robot.resetName();
    expect(robot.name).not.toBe(first);
    expect(robot.name).toMatch(/^[A-Z]{2}\d{3}$/);
  });
  test("a reset name is never used twice", () => {
    const robot = new Robot();
    const seen = new Set([robot.name]);
    for (let i = 0; i < 500; i++) {
      robot.resetName();
      seen.add(robot.name);
    }
    expect(seen.size).toBe(501);
  });
});

test.describe("uniqueness", () => {
  test("many robots all get different names", () => {
    const names = new Set<string>();
    for (let i = 0; i < 5000; i++) {
      names.add(new Robot().name);
    }
    expect(names.size).toBe(5000);
  });
});
