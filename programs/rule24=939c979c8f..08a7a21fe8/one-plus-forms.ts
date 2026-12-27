// The same with a declared parameter, a class in a number, a template and a Symbol.
const obj: any = { valueOf: () => 1, toString: () => "S" };
class A { static valueOf() { return 7; } }
const out: string[] = [];
const param = (n: number): string => ["x" + n, n + "x"].join(" ");
out.push(param(obj), param(A as any));
const log: string[] = [];
const make = (name: string): any => ({ valueOf: () => (log.push("v" + name), name), toString: () => (log.push("s" + name), name + "s") });
const next = (name: string): string => (log.push("n" + name), name);
function three(a: number, b: number): string { return "a" + String(a) + next("1") + String(b) + next("2"); }
out.push(three(make("p"), make("q")), log.splice(0).join());
function template(a: number): string { return `a${a}${next("1")}`; }
out.push(template(make("p")), log.splice(0).join());
for (const f of [() => param(Symbol("y") as any), () => { let s = "x"; s += Symbol("y") as any; return s; }]) {
  try { out.push(f()); } catch (e) { out.push((e as Error).name); }
}
console.log(out.join(" | "));
