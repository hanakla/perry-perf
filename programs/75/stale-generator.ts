// What a program sees without a forced collection, for each form of the crash fix.
function* allocating(round: number): any {
  let list: any[] = [];
  for (let i = 0; i < 200; i++) list.push({ i, text: "x" + i });
  yield list.length + round;
  yield list;
}
function* delegating(round: number): any { yield* allocating(round); }
function plain(round: number): number { const [first] = allocating(round); return first; }
function through(round: number): number { const [first] = delegating(round); return first; }
let a: any;
const forms: [string, (round: number) => number][] = [
  ["declared", plain],
  ["delegated", through],
  ["assigned", (round) => { [a] = allocating(round); return a; }],
];
for (const [name, use] of forms) {
  const seen = new Map<string, number>();
  let firstBad = -1;
  for (let round = 0; round < 5000; round++) {
    let result = "right";
    try {
      const value = use(round);
      if (value !== 200 + round) result = `wrong ${typeof value}`;
    } catch (e) {
      result = String(e);
    }
    if (result !== "right" && firstBad < 0) firstBad = round;
    seen.set(result, (seen.get(result) ?? 0) + 1);
  }
  console.log(name, firstBad, [...seen].map(([k, v]) => `${k}: ${v}`).join("; "));
}
