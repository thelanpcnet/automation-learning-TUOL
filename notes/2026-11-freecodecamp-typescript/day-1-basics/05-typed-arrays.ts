const numbers: number[] = [1, 2, 3];
const names: Array<string> = ["a", "b"];

// @ts-expect-error string into number[]
numbers.push("4");

const ids: number[] = [];
ids.push(7);

type Todo = { id: number; text: string; done: boolean };
const todos: Todo[] = [
  { id: 1, text: "Learn TS", done: false },
  { id: 2, text: "Write kata", done: true },
];
const doneTexts = todos.filter((t) => t.done).map((t) => t.text);
console.log(doneTexts);

function first(items: readonly string[]): string | undefined {
  return items[0];
}
const fixed: readonly number[] = [1, 2];
// @ts-expect-error readonly array
fixed.push(3);
console.log(first(["x"]), first([]));

const pair: [string, number] = ["retries", 2];
// @ts-expect-error wrong order
const wrong: [string, number] = [2, "retries"];

console.log(names, ids, pair, wrong);
