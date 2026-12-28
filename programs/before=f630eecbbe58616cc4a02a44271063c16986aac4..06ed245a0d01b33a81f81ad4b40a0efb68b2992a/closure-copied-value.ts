const out: any[] = [];
function collect(n: number): number[] { const res: number[] = []; for (let i = 0; i < n; i++) res.push(i * 2); return res; }
function inFunction(op: number, out: any[]): void { let g: any; { var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); g = () => { out.push(v.length); }; } { var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } g(); }
function ofParameter(op: number, out: any[], v: any): void { let g: any; { var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); g = () => { out.push(v.length); }; } { var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } g(); }
const inArrow = (op: number, out: any[]): void => { let g: any; { var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); g = () => { out.push(v.length); }; } { var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } g(); };
const line: string[] = [];
for (const [name, f] of [["function", inFunction], ["parameter", ofParameter], ["arrow", inArrow]] as [string, any][]) { const o: any[] = []; try { f(0, o); } catch (e: any) { o.push(e.name); } line.push(name + "=" + o.join()); }
const op: number = line.length - 3;
try { let g: any; { var v: any = collect(2); for (let j = 0; j < v.length; j++) out.push(v[j]); g = () => { out.push(v.length); }; } { var v: any = collect(3); for (let j = 0; j < v.length; j++) out.push(v[j]); } g(); } catch (e: any) { out.push(e.name); }
line.push("module=" + out.join());
console.log(line.join(" "));
