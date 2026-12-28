const out: any[] = [];
function collect(n: number): number[] { const res: number[] = []; for (let i = 0; i < n; i++) res.push(i * 2); return res; }
function inFunction(op: number, out: any[]): void { for (const o of [0, 1]) switch (o) { case 0: var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); break; default: out.push(v.length); var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } }
function ofParameter(op: number, out: any[], v: any): void { for (const o of [0, 1]) switch (o) { case 0: var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); break; default: out.push(v.length); var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } }
const inArrow = (op: number, out: any[]): void => { for (const o of [0, 1]) switch (o) { case 0: var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); break; default: out.push(v.length); var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } };
const line: string[] = [];
for (const [name, f] of [["function", inFunction], ["parameter", ofParameter], ["arrow", inArrow]] as [string, any][]) { const o: any[] = []; try { f(0, o); } catch (e: any) { o.push(e.name); } line.push(name + "=" + o.join()); }
const op: number = line.length - 3;
try { for (const o of [0, 1]) switch (o) { case 0: var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); break; default: out.push(v.length); var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } } catch (e: any) { out.push(e.name); }
line.push("module=" + out.join());
console.log(line.join(" "));
