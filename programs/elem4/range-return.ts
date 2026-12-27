function pick(names: string[], at: number): string { return names[at]; }
function pickNumber(list: number[], at: number): number { return list[at]; }
function use(name: string): string { return typeof name + " " + (name === undefined); }
function run(at: number): string {
  const names: string[] = ["a", "b"]; const list: number[] = [1, 2];
  const v = pick(names, at); const n = pickNumber(list, at);
  const seen = new Set<string>(); seen.add(v);
  return [typeof v, v === undefined, use(v), use(names[at]), typeof n, n === undefined, n + 1, [...seen].map((x) => typeof x)].join();
}
console.log(run(1), run(9));
