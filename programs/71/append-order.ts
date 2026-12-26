// `s = s + a + b` adds `a` before `b` is evaluated, with the default hint.
const log: string[] = [];
const both = (name: string): any => ({
  valueOf() { log.push(`${name}.valueOf`); return `${name}V`; },
  toString() { log.push(`${name}.toString`); return `${name}S`; },
});
const next = (name: string): any => { log.push(`eval ${name}`); return both(name); };
const show = (label: string, value: unknown): void => { console.log(label, value, log.splice(0).join(" ")); };

function objects(): string { let s = "<"; for (let i = 0; i < Number("2"); i++) s = s + next("a") + next("b"); return s; }
function compound(): string { let s = "<"; for (let i = 0; i < Number("2"); i++) s += next("a") + next("b"); return s; }
function literal(): string { let s = "<"; for (let i = 0; i < Number("2"); i++) s = s + "[" + next("a") + "]"; return s; }
function changes(): string {
  let s = "<"; const o: any = { v: 1, valueOf() { return this.v; } };
  for (let i = 0; i < Number("2"); i++) s = s + o + (o.v++, ",");
  return s;
}
function mixed(a: any, b: any): string { let s = "<"; for (let i = 0; i < Number("2"); i++) s = s + a + b; return s; }
show("objects", objects());
show("compound", compound());
show("literal", literal());
show("changes", changes());
show("primitives", mixed(null, undefined) + mixed(true, 10n) + mixed([1, 2], {}));
show("toPrimitive", mixed({ [Symbol.toPrimitive]: (hint: string) => hint }, 1.5));
try { show("symbol", mixed(Symbol("x"), "b")); } catch (e) { show("symbol", (e as Error).name); }
