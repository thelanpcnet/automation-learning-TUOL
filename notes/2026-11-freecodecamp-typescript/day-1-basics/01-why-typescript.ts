function add(a: number, b: number): number {
  return a + b;
}

console.log(add(2, 3));

// @ts-expect-error string is not a number
console.log(add("2", 3));

const user = { name: "Lan", age: 26 };

// @ts-expect-error typo in property name
console.log(user.nmae);
