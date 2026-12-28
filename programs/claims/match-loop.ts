const results: [string, any][] = [["real", null], ["number", 5], ["fraction", 1.5], ["object", { 0: "zero", length: 2, toString: () => "obj" }], ["string", "text on the heap"], ["short", "ab"], ["undefined", undefined], ["null", null], ["boolean", true], ["bigint", 7n], ["symbol", Symbol("s")], ["numbers", [1, 2, 3]], ["map", new Map([["a", 1]])], ["function", (a: any, b: any) => a]];
const table: any = { a: 1, b: 2 }; const map = new Map<string, number>([["b,c", 3]]);
function direct(names: string[], i: number): unknown { return (() => { let t = ""; for (let k = 0; k < names[i].match(/b|c/g)!.length; k++) t += names[i].match(/b|c/g)![k] + ";"; return t; })() }
function variable(names: string[], i: number): unknown { const r = names[i].match(/b|c/g)!; return (() => { let t = ""; for (let k = 0; k < r.length; k++) t += r[k] + ";"; return t; })() }
for (const [name, value] of results) {
  const own: any = { split: () => value, match: () => value, trim: () => value, slice: () => value };
  const names: string[] = ["a", "b,c"].slice(); if (name !== "real") (names as any[])[1] = own;
  for (const [form, use] of [["direct", direct], ["variable", variable]] as [string, (names: string[], i: number) => unknown][]) {
    let out: string; try { out = String(use(names, 1)); } catch (error) { out = (error as Error).name; }
    console.log(name + " " + form + ": " + out);
  }
}
