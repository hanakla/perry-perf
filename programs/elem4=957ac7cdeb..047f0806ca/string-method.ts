const log: string[] = [];
const obj: any = { valueOf() { log.push("v"); return "vv"; }, toString() { log.push("s"); return "ss"; } };
const out: string[] = [];
const note = (name: string, r: unknown): void => { out.push(name + String(r) + log.splice(0).join("")); };
function put(target: (string | object)[]): void { target[1] = obj; }
const len = (s: string): number => s.length;
const eq = (s: string): boolean => s === "ss";
function run(): void {
  const names: string[] = ["a", "b"];
  put(names);
  note("len ", names[1].length); note("arg ", len(names[1])); note("eq ", eq(names[1]) + " " + (names[1] === "b")); note("if ", names[1] ? "t" : "f");
  note("in ", "xxssvv".indexOf(names[1])); note("inc ", "xxssvv".includes(names[1])); note("rep ", "xssx".replace(names[1], "-")); note("con ", "q".concat(names[1])); note("< ", names[1] < "t");
}
run();
console.log(out.join(","));
