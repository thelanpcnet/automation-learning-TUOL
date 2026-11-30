import { test, expect } from "@playwright/test";
import { Clock } from "../src/clock";

test.describe("create and print", () => {
  test("on the hour", () => {
    expect(new Clock(8).toString()).toBe("08:00");
  });
  test("with minutes", () => {
    expect(new Clock(9, 5).toString()).toBe("09:05");
  });
  test("hour wraps at 24", () => {
    expect(new Clock(24, 0).toString()).toBe("00:00");
    expect(new Clock(25, 0).toString()).toBe("01:00");
  });
  test("negative hour", () => {
    expect(new Clock(-1, 0).toString()).toBe("23:00");
  });
  test("minutes roll into hours", () => {
    expect(new Clock(1, 160).toString()).toBe("03:40");
  });
  test("negative minutes roll back", () => {
    expect(new Clock(2, -30).toString()).toBe("01:30");
    expect(new Clock(0, -160).toString()).toBe("21:20");
  });
});

test.describe("plus and minus", () => {
  test("plus minutes", () => {
    expect(new Clock(10, 0).plus(3).toString()).toBe("10:03");
    expect(new Clock(23, 59).plus(2).toString()).toBe("00:01");
  });
  test("minus minutes", () => {
    expect(new Clock(10, 3).minus(3).toString()).toBe("10:00");
    expect(new Clock(0, 30).minus(60).toString()).toBe("23:30");
  });
  test("does not change the original", () => {
    const clock = new Clock(5, 0);
    clock.plus(10);
    expect(clock.toString()).toBe("05:00");
  });
});

test.describe("equality", () => {
  test("same time is equal", () => {
    expect(new Clock(15, 37).equals(new Clock(15, 37))).toBe(true);
  });
  test("equal after wrapping", () => {
    expect(new Clock(24, 0).equals(new Clock(0, 0))).toBe(true);
  });
  test("different times are not equal", () => {
    expect(new Clock(1, 1).equals(new Clock(1, 2))).toBe(false);
  });
});
