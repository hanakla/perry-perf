// No `any`: a `string[]` goes to a parameter with wider elements, which stores an object.
const obj = { valueOf: () => 1, toString: () => "S" };
const out: string[] = [];
function put(list: (string | object)[]): void { list[1] = obj; }
function build(rounds: number): string {
  const names: string[] = ["a", "b"];
  put(names);
  const once = "[" + names[1] + "]" + names[0];
  let t = "";
  for (let i = 0; i < rounds; i++) t = t + names[1] + names[0];
  return once + " " + t;
}
out.push(build(2));
const record = { name: "n" };
function rename(target: { name: string | object }): void { target.name = obj; }
rename(record);
out.push("<" + record.name + ">");
function field(): string { const r = { name: "n" }; rename(r); return "<" + r.name + ">" + r.name; }
out.push(field());
function counts(rounds: number): string {
  const list: number[] = [1, 2];
  (list as (number | object)[])[1] = obj;
  let t = "";
  for (let i = 0; i < rounds; i++) t = t + list[1] + list[0];
  return t + " " + (list[1] + 1) + " " + `${list[1]}`;
}
out.push(counts(2));
console.log(out.join(" | "));
