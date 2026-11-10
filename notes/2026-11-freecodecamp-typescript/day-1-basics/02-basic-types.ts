const title: string = "Login test";
const retries: number = 2;
const isFlaky: boolean = false;

// inferred as string
let browser = "chromium";
// @ts-expect-error number is not a string
browser = 5;

function repeat(text: string, times: number): string {
  return text.repeat(times);
}
console.log(repeat("ab", 3));

function log(message: string): void {
  console.log(`[log] ${message}`);
}
log(title);

// any turns checking off, unknown forces a check first
const anything: any = "text";
const input: unknown = "text";
// @ts-expect-error input is unknown
input.toUpperCase();
if (typeof input === "string") {
  console.log(input.toUpperCase());
}

console.log(retries, isFlaky, anything);
