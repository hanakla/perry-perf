// The program replaces the iteration of arrays: the replacement gets the array of string
// literals and stores an object into it.
const item: any = { valueOf: () => "v", toString: () => "text" };
const values = Array.prototype[Symbol.iterator];
function run(): string {
  const names: string[] = ["a", "b", "c"]; let text = "";
  for (const name of names) text += "[" + name + "]" + typeof name;
  for (let i = 0; i < names.length; i++) text += "(" + names[i] + ")" + typeof names[i];
  return text;
}
console.log(run());
(Array.prototype as any)[Symbol.iterator] = function (this: any[]) { this[1] = item; return values.call(this); };
let line = ""; try { line = run(); } catch (e) { line = "error " + String(e); }
(Array.prototype as any)[Symbol.iterator] = values;
console.log(line);
