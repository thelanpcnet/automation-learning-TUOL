import { test, expect } from "@playwright/test";
import { GradeSchool } from "../src/grade-school";

test.describe("roster", () => {
  test("empty school has an empty roster", () => {
    expect(new GradeSchool().roster()).toEqual({});
  });
  test("adding a student shows up in the roster", () => {
    const school = new GradeSchool();
    school.add("Aimee", 2);
    expect(school.roster()).toEqual({ 2: ["Aimee"] });
  });
  test("names inside a grade are sorted", () => {
    const school = new GradeSchool();
    school.add("Peter", 2);
    school.add("Anna", 2);
    school.add("Barb", 2);
    expect(school.roster()).toEqual({ 2: ["Anna", "Barb", "Peter"] });
  });
  test("grades are separate", () => {
    const school = new GradeSchool();
    school.add("Jim", 3);
    school.add("Anna", 1);
    expect(school.roster()).toEqual({ 1: ["Anna"], 3: ["Jim"] });
  });
  test("changing the returned roster does not change the school", () => {
    const school = new GradeSchool();
    school.add("Aimee", 2);
    school.roster()[2].push("Intruder");
    expect(school.roster()).toEqual({ 2: ["Aimee"] });
  });
});

test.describe("grade", () => {
  test("students in a grade, sorted", () => {
    const school = new GradeSchool();
    school.add("Peter", 2);
    school.add("Anna", 2);
    school.add("Jim", 3);
    expect(school.grade(2)).toEqual(["Anna", "Peter"]);
  });
  test("an empty grade gives an empty list", () => {
    expect(new GradeSchool().grade(5)).toEqual([]);
  });
  test("changing the returned list does not change the school", () => {
    const school = new GradeSchool();
    school.add("Aimee", 2);
    school.grade(2).push("Intruder");
    expect(school.grade(2)).toEqual(["Aimee"]);
  });
});

test.describe("a student can only be in one grade", () => {
  test("adding the same name again moves the student", () => {
    const school = new GradeSchool();
    school.add("Chelsea", 3);
    school.add("Chelsea", 7);
    expect(school.grade(3)).toEqual([]);
    expect(school.grade(7)).toEqual(["Chelsea"]);
    expect(school.roster()).toEqual({ 7: ["Chelsea"] });
  });
});
