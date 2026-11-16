export {};

// T is a type placeholder: the same type goes in and comes out
function firstOf<T>(items: T[]): T | undefined {
  return items[0];
}
const firstNumber = firstOf([1, 2, 3]); // number | undefined
const firstText = firstOf(["a", "b"]); // string | undefined
console.log(firstNumber, firstText);

// you can also give the type yourself
// @ts-expect-error "a" is not a number
firstOf<number>(["a"]);

// more than one placeholder
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
console.log(pair("retries", 2));

// generic types
type Box<T> = { value: T };
const numberBox: Box<number> = { value: 1 };
// @ts-expect-error value must be a number
const badBox: Box<number> = { value: "x" };

// constraint: T must have a length
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(longest("ab", "abc"), longest([1], [1, 2]));
// @ts-expect-error numbers have no length
longest(1, 2);

// keyof: K must be a real key of T
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
const people = [
  { name: "Lan", age: 30 },
  { name: "Tuol", age: 25 },
];
console.log(pluck(people, "name"));
// @ts-expect-error email is not a key
pluck(people, "email");

console.log(numberBox, badBox);
