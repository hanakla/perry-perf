// ns per pattern over strings, best of many short batches. With an argument,
// only the row of that name runs, so that the rows share no type feedback.
const only = process.argv[2];
let sink = 0;
const N = 1000;
function run(name: string, f: () => void): void {
  if (only !== undefined && only !== name) return;
  for (let i = 0; i < 200; i++) f();
  let best = 1e9;
  const end = performance.now() + 60;
  while (performance.now() < end) {
    const t = performance.now();
    f();
    best = Math.min(best, ((performance.now() - t) * 1e6) / N);
  }
  console.log(name.padEnd(28) + best.toFixed(2));
}
const both = (name: string, p: any): void => {
  run("assign " + name, () => {
    let a: any, b: any;
    for (let i = 0; i < N; i++) { [a, b] = p; sink += a === b ? 1 : 0; }
  });
  run("default " + name, () => {
    for (let i = 0; i < N; i++) { const [a = 1, b = 2] = p; sink += a === b ? 1 : 0; }
  });
};
let built = "";
for (let i = 0; i < 10; i++) built += String.fromCharCode(97 + i);
both("array", [1, 2, 3]);
both("short", ["x", "yz"].join(""));
both("heap", "abcdefghij".slice(1));
both("concatenated", built);
both("800 bytes", "abcdefgh".repeat(100));
both("80000 bytes", "abcdefgh".repeat(10000));
both("accents", "éèàü".repeat(2));
both("surrogate pairs", "😀😁😂");
both("exhausted", "x");
both("empty", ["", ""].join(""));
run("typed", () => {
  const p: string = built;
  let a: any, b: any;
  for (let i = 0; i < N; i++) { [a, b] = p; sink += a === b ? 1 : 0; }
});
run("literal", () => {
  for (let i = 0; i < N; i++) { const [a = 1, b = 2] = "xy"; sink += a === (b as any) ? 1 : 0; }
});
// These take the iterator steps.
both("lone surrogates", "\ud83d-\ud83d");
both("String object", new String("xyz"));
both("typed array", new Uint8Array([1, 2, 3]));
if (sink === 0.5) console.log(sink);
