const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return "vv"; }, toString() { log.push("s"); return "ss"; } };
const out: string[] = [];
const note = (name: string, r: unknown): void => { out.push(name + String(r) + log.splice(0).join("")); };
function put(target: (string | object)[]): void { target[1] = obj; }
const record = { name: "n" };
function rename(target: { name: string | object }): void { target.name = obj; }
class User { name: string = "u"; }
function run(rounds: number): void {
  const local = { name: "n" }; rename(local); rename(record);
  const user = new User(); rename(user);
  note("rec ", "<" + record.name + ">" + local.name); note("cls ", "<" + user.name + ">");
  let t = ""; for (let i = 0; i < rounds; i++) t = t + user.name + local.name; note("loop ", t);
}
run(2);
console.log(out.join(","));
