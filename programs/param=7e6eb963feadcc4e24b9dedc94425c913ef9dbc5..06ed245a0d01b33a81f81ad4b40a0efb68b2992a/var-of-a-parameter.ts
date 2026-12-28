// A `var` with the name of a parameter, declared with a value in two blocks: one binding.
function collect(n: number): number[] { const res: number[] = []; for (let i = 0; i < n; i++) res.push(i * 2); return res; }
function object(x: any): any { let g: any; { var x: any = { a: 1 }; g = () => x.a; } { var x: any = { a: 2 }; } return g(); }
function records(x: any): any { let g: any; { var x: any = [{ a: 1 }]; g = () => x[0].a; } { var x: any = [{ a: 2 }]; } return g(); }
function arrow(x: any): any { let g: any; { var x: any = () => 1; g = () => x(); } { var x: any = () => 2; } return g(); }
function copied(x: any): any { let g: any; const out: number[] = []; { var x: any = collect(2); for (let j = 0; j < x.length; j++) out.push(x[j]); g = () => x.length; } { var x: any = collect(3); for (let j = 0; j < x.length; j++) out.push(x[j]); } return g() + ":" + out.join(); }
// Without a closure, in the blocks alone and after them.
function recordsInBlocks(x: any): any { let t = 0; { var x: any = [{ a: 1 }]; t += x[0].a; } { var x: any = [{ a: 2 }]; t += x[0].a; } return t; }
function arrowInBlocks(x: any): any { let t = 0; { var x: any = () => 1; t += x(); } { var x: any = () => 2; t += x(); } return t; }
function recordsAfter(x: any): any { let t = 0; { var x: any = [{ a: 1 }]; t += x[0].a; } { var x: any = [{ a: 2 }]; t += x[0].a; } return t + x[0].a; }
function arrowAfter(x: any): any { let t = 0; { var x: any = () => 1; t += x(); } { var x: any = () => 2; t += x(); } return t + x(); }
const line: string[] = [];
for (const [name, f] of [["object", object], ["records", records], ["arrow", arrow], ["copied", copied], ["recordsInBlocks", recordsInBlocks], ["arrowInBlocks", arrowInBlocks], ["recordsAfter", recordsAfter], ["arrowAfter", arrowAfter]] as [string, (x: any) => any][]) {
  let v: any; try { v = f(0); } catch (e: any) { v = e.name; }
  line.push(name + "=" + v);
}
console.log(line.join(" "));
