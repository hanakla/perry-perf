// One `+` or `+=` with an object: the result and the order of the conversions, on one line.
const obj: any = { valueOf: () => 1, toString: () => "S" };
class A { static valueOf() { return 7; } }
const out: string[] = [];
function plusAssign(v: any, rounds: number): string { let s = "x"; for (let i = 0; i < rounds; i++) s += v; return s; }
function plainAdd(v: any, rounds: number): string { let s = "x"; for (let i = 0; i < rounds; i++) s = s + v; return s; }
out.push([plusAssign(obj, 2), plusAssign(A, 2), plainAdd(obj, 2), plainAdd(A, 2)].join(" "));
const n: number = obj;
out.push(["x" + n, n + "x"].join(" "));
const log: string[] = [];
const late: any = { toString() { log.push("convert"); return "T"; } };
const m: number = late;
const next = (): string => (log.push("next"), "N");
out.push("a" + String(m) + next(), log.join());
console.log(out.join(" | "));
