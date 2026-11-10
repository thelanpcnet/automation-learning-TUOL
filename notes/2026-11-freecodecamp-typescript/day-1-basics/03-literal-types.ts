const env = "staging"; // type "staging"
let looseBrowser = "chromium"; // type string

let direction: "up" = "up";
// @ts-expect-error only "up" allowed
direction = "down";

type Browser = "chromium" | "firefox" | "webkit";

function launch(b: Browser): string {
  return `launching ${b}`;
}
console.log(launch("firefox"));
// @ts-expect-error not in the union
console.log(launch("safari"));

const config = { retries: 2, browser: "webkit" } as const;
// @ts-expect-error readonly
config.retries = 3;
console.log(launch(config.browser));

console.log(env, looseBrowser, direction);
