// Nothing writes the array: an index past its end reads `undefined`.
const out: string[] = [];
const note = (name: string, f: () => unknown): void => { try { out.push(name + String(f())); } catch (e) { out.push(name + (e as Error).name); } };
function run(at: number): void {
  const names: string[] = ["a", "b"];
  out.push("chain " + ("[" + names[at] + "]" + names[0]));
  out.push("eq " + (names[at] === undefined) + " " + typeof names[at]);
  out.push("if " + (names[at] ? "t" : "f"));
  out.push("arg " + "xundefined".indexOf(names[at]));
  try { out.push("len " + names[at].length); } catch (e) { out.push("len " + (e as Error).name); }
}
run(5);
console.log(out.join(","));
