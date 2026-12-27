const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return "vv"; }, toString() { log.push("s"); return "ss"; } };
const out: string[] = [];
const note = (name: string, r: unknown): void => { out.push(name + String(r) + log.splice(0).join("")); };
function put(target: (string | object)[]): void { target[1] = obj; }
function run(rounds: number): void {
  const names: string[] = [];
  names.push("a"); names.push("b");
  put(names);
  note("one ", "[" + names[1]); note("chain ", "[" + names[1] + "]" + names[0]);
  let t = ""; for (let i = 0; i < rounds; i++) t = t + names[1] + names[0]; note("loop ", t);
}
run(2);
console.log(out.join(","));
