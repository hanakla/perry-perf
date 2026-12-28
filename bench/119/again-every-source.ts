// Every kind of source in a spread, in Object.assign and in an object rest pattern.
let sink = 0;
// The other forms run once, so that every layout gets the same number as in the whole program.
const only = [
  "spread literal of 4 keys",
  "spread literal of 16 keys",
  "spread 16 added keys",
  "spread index keys",
  "spread symbol key",
  "spread empty object",
  "spread array of 4",
  "spread array with a named key",
  "spread ArrayBuffer",
  "spread Date",
  "rest Date",
  "spread Map",
  "spread Set",
  "rest Set",
  "spread Error",
  "spread number",
  "assign onto Object.create",
  "assign onto an array",
];
function time(name: string, n: number, f: () => any) {
  if (!only.includes(name)) { f(); return; }
  for (let i = 0; i < n; i++) { const r = f(); if (r) sink++; }
  let best = Infinity;
  for (let rep = 0; rep < 5; rep++) {
    const t0 = process.hrtime.bigint();
    for (let i = 0; i < n; i++) { const r = f(); if (r) sink++; }
    const ns = Number(process.hrtime.bigint() - t0) / n;
    if (ns < best) best = ns;
  }
  console.log(`${name}  ${best.toFixed(1)} ns`);
}

const N = 4000;
class Point { x = 1; y = 2; z = 3; w = 4; }
function added(n: number): any {
  const o: any = {};
  for (let i = 0; i < n; i++) o["k" + i] = i;
  return o;
}
function args(..._rest: any[]): any { return arguments; }
const parent = { p: 1 };
const failure: any = new Error("no");
const named: any = [1, 2, 3, 4];
named.label = "four";
const sources: [string, any][] = [
  ["literal of 4 keys", { k0: 0, k1: 1, k2: 2, k3: 3 }],
  ["literal of 16 keys", { k0: 0, k1: 1, k2: 2, k3: 3, k4: 4, k5: 5, k6: 6, k7: 7, k8: 8, k9: 9, k10: 10, k11: 11, k12: 12, k13: 13, k14: 14, k15: 15 }],
  ["4 added keys", added(4)],
  ["16 added keys", added(16)],
  ["class instance", new Point()],
  ["index keys", { 0: "a", 1: "b", 2: "c", 3: "d" }],
  ["getter", { get k0() { return 0; }, k1: 1, k2: 2, k3: 3 }],
  ["symbol key", { k0: 0, k1: 1, [Symbol("s")]: 2 }],
  ["Object.create", Object.assign(Object.create(parent), { k0: 0, k1: 1 })],
  ["empty object", {}],
  ["array of 4", [1, 2, 3, 4]],
  ["array with a named key", named],
  ["Uint8Array of 4", new Uint8Array(4)],
  ["Buffer of 4", Buffer.from([1, 2, 3, 4])],
  ["ArrayBuffer", new ArrayBuffer(4)],
  ["string of 4", "abcd"],
  ["Date", new Date(0)],
  ["Map", new Map([[1, 2]])],
  ["Set", new Set([1])],
  ["Error", failure],
  ["function", () => 1],
  ["arguments", args(1, 2, 3, 4)],
  ["number", 1],
  ["false", false],
  ["undefined", undefined],
  ["null", null],
];
for (const [name, source] of sources) {
  time(`spread ${name}`, N, () => ({ ...source }));
  time(`assign ${name}`, N, () => Object.assign({}, source));
  if (source == null) continue;
  time(`rest ${name}`, N, () => { const { other, ...rest } = source; return rest; });
}
const literal: any = sources[0][1];
const four: any = sources[2][1];
const more: any = { m0: 0, m1: 1 };
const absent: any = undefined;
time("rest of a literal without its key", N, () => { const { k0, ...rest } = literal; return rest; });
time("rest of added keys without one", N, () => { const { k0, ...rest } = four; return rest; });
time("assign two literals", N, () => Object.assign({}, literal, more));
time("assign two sources of added keys", N, () => Object.assign({}, four, four));
time("assign a literal and undefined", N, () => Object.assign({}, literal, absent));
time("assign onto a literal", N, () => Object.assign({ a: 1, b: 2 }, literal));
time("assign added keys onto a literal", N, () => Object.assign({ a: 1, b: 2 }, four));
const target: any = { k0: 0, k1: 0, k2: 0, k3: 0 };
time("assign onto the same keys", N, () => Object.assign(target, literal));
time("assign onto a class instance", N, () => Object.assign(new Point(), literal));
time("assign onto Object.create", N, () => Object.assign(Object.create(parent), literal));
time("assign onto an array", N, () => Object.assign([0, 0, 0, 0], sources[10][1]));
if (sink === 0) console.log("sink");
