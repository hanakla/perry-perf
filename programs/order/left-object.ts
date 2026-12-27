// The left side of `s = s + "." + b` holds an object.
const log: string[] = [];
const both = (name: string): any => ({
  valueOf() { log.push(`${name}.valueOf`); return `${name}V`; },
  toString() { log.push(`${name}.toString`); return `${name}S`; },
});
const next = (name: string): any => { log.push(`eval ${name}`); return both(name); };
function left(values: any[]): string {
  let s: any = "", out = "";
  for (const v of values) { s = v; s = s + "." + next("b"); out += s + ";"; }
  return out;
}
console.log(left([both("s")]), log.splice(0).join(" "));
