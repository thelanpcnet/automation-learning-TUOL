type User = {
  id: number;
  name: string;
  isAdmin: boolean;
};

const lan: User = { id: 1, name: "Lan", isAdmin: false };

// @ts-expect-error isAdmin is missing
const broken: User = { id: 2, name: "Tuol" };

// @ts-expect-error age is not in User
const extra: User = { id: 3, name: "X", isAdmin: true, age: 20 };

type Address = { city: string; country: string };
type Employee = { user: User; address: Address };
const emp: Employee = {
  user: lan,
  address: { city: "Ho Chi Minh", country: "VN" },
};
console.log(emp.address.city);

type Point = { readonly x: number; readonly y: number };
const p: Point = { x: 1, y: 2 };
// @ts-expect-error readonly
p.x = 10;

function greet(user: User): string {
  return `Hi ${user.name}${user.isAdmin ? " (admin)" : ""}`;
}
console.log(greet(lan));

console.log(broken, extra);
