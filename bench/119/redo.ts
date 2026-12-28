let sink = 0, serial = 0;
const N = 2000;
const small: { x: number; y: number }[] = [];
for (let i = 0; i < N; i++) small.push({ x: i, y: i + 1 });
const withKeys = (count: number): any => { const o: any = {}; for (let i = 0; i < count; i++) o["key" + i] = i; return o; };
const wide = withKeys(200), wider = withKeys(2000);
const keysOf = (count: number, prefix: string): string[] => { const keys: string[] = []; for (let i = 0; i < count; i++) keys.push(prefix + i); return keys; };
const collect = (keys: string[]): number => {
  let acc: any = {};
  for (let i = 0; i < keys.length; i++) { const k = keys[i]; acc = { ...acc, [k]: i }; }
  return acc[keys[keys.length - 1]];
};
const report = (name: string, ns: number): void => console.log(name.padEnd(44) + ns.toFixed(2) + " ns");
for (const count of [8, 20, 100]) {
  const objects = Math.ceil(2000 / count);
  const same = keysOf(count, "same");
  let best = 1e9;
  for (let r = 0; r < 60; r++) {
    const t = performance.now();
    for (let i = 0; i < objects; i++) sink += collect(same);
    best = Math.min(best, (performance.now() - t) * 1e6 / objects / count);
  }
  report("{...acc, [k]: v} the same " + count + " keys", best);
  best = 1e9;
  for (let r = 0; r < 60; r++) {
    const lists: string[][] = [];
    for (let i = 0; i < objects; i++) lists.push(keysOf(count, "new" + serial++ + "_"));
    const t = performance.now();
    for (const keys of lists) sink += collect(keys);
    best = Math.min(best, (performance.now() - t) * 1e6 / objects / count);
  }
  report("{...acc, [k]: v} " + count + " new keys each time", best);
}
const forms: [string, number, () => number][] = [
  ["{...o}", 10, () => { let t = 0; for (let i = 0; i < N; i++) { const o = { ...small[i] }; t += o.x + o.y; } return t; }],
  ["{...o, z: 1}", 10, () => { let t = 0; for (let i = 0; i < N; i++) { const o = { ...small[i], z: 1 }; t += o.x + o.z; } return t; }],
  ["{z: 1, ...o}", 10, () => { let t = 0; for (let i = 0; i < N; i++) { const o = { z: 1, ...small[i] }; t += o.x + o.z; } return t; }],
  ["{...o} of 200 keys: twenty copies", 1, () => { let t = 0; for (let i = 0; i < 20; i++) { const o = { ...wide }; t += o.key7; } return t; }],
  ["{...o} of 2000 keys: twenty copies", 1, () => { let t = 0; for (let i = 0; i < 20; i++) { const o = { ...wider }; t += o.key7; } return t; }],
];
for (const [name, repeats, f] of forms) {
  for (let r = 0; r < 200; r++) sink += f();
  const per = repeats === 1 ? 20 : N;
  let best = 1e9; const end = performance.now() + 350;
  while (performance.now() < end) { const t = performance.now(); for (let r = 0; r < repeats; r++) sink += f(); best = Math.min(best, (performance.now() - t) / repeats * 1e6 / per); }
  report(name, best);
}
if (sink === 0.5) console.log(sink);
