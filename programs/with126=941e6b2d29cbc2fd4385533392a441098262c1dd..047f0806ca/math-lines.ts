// A const that holds a Math function is read by each call through it, also in the body
// of a generator or an async function, before and after a `yield` or an `await`.
const log: string[] = [];
const arg = (n: number): number => { log.push(String(n)); return n; };
const later = async (n: number): Promise<number> => { log.push("<" + n); await null; log.push(n + ">"); return n; };
const drain = (steps: Iterator<unknown>): unknown => {
  const seen: unknown[] = [];
  for (let step = steps.next(); ; step = steps.next(step.value)) { seen.push(step.value); if (step.done) return seen.join(); }
};

const forms: [string, () => unknown][] = [
  ["generator", () => drain(plain())], ["generator, yield before", () => drain(yieldBefore())],
  ["generator, yield between", () => drain(yieldBetween())], ["generator, yield in argument", () => drain(yieldArgument())],
  ["generator, loop", () => drain(yieldLoop())], ["generator, closure", () => drain(yieldClosure())],
  ["async", noAwait], ["async, await before", awaitBefore], ["async, await between", awaitBetween],
  ["async, await in argument", awaitArgument], ["async, loop", awaitLoop], ["async, closure", awaitClosure],
  ["async generator", asyncSteps],
];
type Result = [string, Promise<unknown>, string];
const start = ([name, f]: [string, () => unknown]): Result => {
  const out = new Promise((resolve) => resolve(f())).catch((e) => (e as Error).name + ": " + (e as Error).message);
  return [name, out, log.splice(0).join(" ")];
};
const report = async (when: string, [name, out, first]: Result) => {
  const value = await out;
  got.push([when, name, "|", value, "|", first, "|", log.splice(0).join(" ")].join(" "));
  words.push(String(value).replace(/(\w)\w*Error: .*/, "$1!"));
};
const early = forms.map(start);

const max = Math.max;
const min = Math.min;

function* plain() { return max(arg(1), arg(2)); }
function* yieldBefore(): Generator<any, any, any> { const a = yield 5; return max(a, arg(2)); }
function* yieldBetween(): Generator<any, any, any> { const a = max(arg(1), arg(2)); const b = yield a; return min(b, arg(9)); }
function* yieldArgument(): Generator<any, any, any> { return max(arg(1), yield 7); }
function* yieldLoop(): Generator<any, any, any> { let n = 0; for (let i = 0; i < 3; i++) n = max(n, yield i * 2); return n; }
function* yieldClosure(): Generator<any, any, any> { const pick = (a: number) => min(a, 3); yield 1; return pick(arg(4)); }
async function noAwait() { return max(arg(1), arg(2)); }
async function awaitBefore() { const a = await later(5); return max(a, arg(2)); }
async function awaitBetween() { const a = max(arg(1), arg(2)); const b = await later(a); return min(b, arg(9)); }
async function awaitArgument() { return max(arg(1), await later(7)); }
async function awaitLoop() { let n = 0; for (let i = 0; i < 3; i++) n = max(n, await later(i)); return n; }
async function awaitClosure() { const pick = (a: number) => min(a, 3); await null; return pick(arg(4)); }
async function* steps() { yield max(arg(1), arg(2)); yield min(await later(3), arg(4)); }
async function asyncSteps() { const seen: number[] = []; for await (const n of steps()) seen.push(n); return seen.join(); }
class Range {
  low: number;
  high: number;
  constructor(low: number, high: number) { this.low = low; this.high = high; }
  async clamp(n: number) { return max(this.low, min(await later(n), this.high)); }
}

// The declaration of a `switch` case that did not run, in the bodies themselves.
function* skipped(op: number): Generator<any, any, any> {
  yield 0;
  switch (op) {
    case 0: const pow = Math.pow; yield pow(arg(2), arg(3)); break;
    default: yield pow(arg(2), arg(3));
  }
}
async function skippedAsync(op: number) {
  await null;
  switch (op) {
    case 0: const pow = Math.pow; return pow(arg(2), await later(3));
    default: return pow(arg(2), await later(3));
  }
}

async function main() {
  // A body that awaits first resumes after the declaration: it may not throw.
  await Promise.all(early.map(([, out]) => out));
  log.length = 0;
  for (const result of early) await report("before", result);
  for (const form of forms) await report("after", start(form));
  await report("after", start(["method", () => new Range(1, 9).clamp(12)]));
  for (const op of [0, 1]) {
    await report("switch", start(["generator " + op, () => drain(skipped(op))]));
    await report("switch", start(["async " + op, () => skippedAsync(op)]));
  }
}
const got: string[] = [];
const words: string[] = [];
const want: string[] = ["before generator | ReferenceError: Cannot access 'max' before initialization |  | ", "before generator, yield before | ReferenceError: Cannot access 'max' before initialization |  | ", "before generator, yield between | ReferenceError: Cannot access 'max' before initialization |  | ", "before generator, yield in argument | ReferenceError: Cannot access 'max' before initialization |  | ", "before generator, loop | ReferenceError: Cannot access 'max' before initialization |  | ", "before generator, closure | ReferenceError: Cannot access 'min' before initialization | 4 | ", "before async | ReferenceError: Cannot access 'max' before initialization |  | ", "before async, await before | 5 | <5 | ", "before async, await between | ReferenceError: Cannot access 'max' before initialization |  | ", "before async, await in argument | ReferenceError: Cannot access 'max' before initialization |  | ", "before async, loop | ReferenceError: Cannot access 'max' before initialization |  | ", "before async, closure | 3 |  | ", "before async generator | ReferenceError: Cannot access 'max' before initialization |  | ", "after generator | 2 | 1 2 | ", "after generator, yield before | 5,5 | 2 | ", "after generator, yield between | 2,2 | 1 2 9 | ", "after generator, yield in argument | 7,7 | 1 | ", "after generator, loop | 0,2,4,4 |  | ", "after generator, closure | 1,3 | 4 | ", "after async | 2 | 1 2 | ", "after async, await before | 5 | <5 | 5> 2", "after async, await between | 2 | 1 2 <2 | 2> 9", "after async, await in argument | 7 | 1 <7 | 7>", "after async, loop | 2 | <0 | 0> <1 1> <2 2>", "after async, closure | 3 |  | 4", "after async generator | 2,3 | 1 2 | <3 3> 4", "after method | 9 | <12 | 12>", "switch generator 0 | 0,8, | 2 3 | ", "switch async 0 | 8 |  | 2 <3 3>", "switch generator 1 | ReferenceError: Cannot access 'pow' before initialization |  | ", "switch async 1 | ReferenceError: Cannot access 'pow' before initialization |  | "];
main().then(() => console.log(got.length, "lines, wrong:", got.map((g, i) => (g === want[i] ? "" : i + ":" + g.replace(/ initialization.*/, "").slice(0, 40))).filter((g) => g).join(" ; ")));
