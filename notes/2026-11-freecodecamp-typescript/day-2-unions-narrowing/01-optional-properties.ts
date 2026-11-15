export {};

type TestCase = {
  id: number;
  title: string;
  retries?: number;
  error?: string;
};

const passing: TestCase = { id: 1, title: "Login" };
const flaky: TestCase = { id: 2, title: "Search", retries: 2, error: "Timeout" };

// retries is number | undefined, so you cannot use it as a number directly
// @ts-expect-error possibly undefined
const doubled: number = passing.retries * 2;

// default value with ??
const retries = passing.retries ?? 0;
console.log(retries * 2);

// optional chaining: stops and returns undefined if error is missing
console.log(passing.error?.toUpperCase());
console.log(flaky.error?.toUpperCase());

// optional parameter
function label(title: string, suffix?: string): string {
  return suffix ? `${title} ${suffix}` : title;
}
console.log(label("Login"), label("Login", "(slow)"));

// not called: it would crash when suffix is missing, and TS warns about it
function shout(suffix?: string): string {
  // @ts-expect-error suffix may be undefined
  return suffix.toUpperCase();
}
console.log(shout);

// default parameter value: the type stays string
function repeatText(text: string, times = 2): string {
  return text.repeat(times);
}
console.log(repeatText("ab"));

console.log(doubled);
