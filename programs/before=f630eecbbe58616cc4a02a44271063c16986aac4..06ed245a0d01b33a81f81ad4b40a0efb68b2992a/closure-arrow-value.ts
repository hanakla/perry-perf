const out: any[] = [];
function collect(n: number): number[] { const res: number[] = []; for (let i = 0; i < n; i++) res.push(i * 2); return res; }
function inFunction(op: number, out: any[]): void { let g: any; { var v: any = (): number => 1; out.push(v()); g = () => { out.push(v()); }; } { var v: any = (): number => 2; out.push(v()); } g(); }
function ofParameter(op: number, out: any[], v: any): void { let g: any; { var v: any = (): number => 1; out.push(v()); g = () => { out.push(v()); }; } { var v: any = (): number => 2; out.push(v()); } g(); }
const inArrow = (op: number, out: any[]): void => { let g: any; { var v: any = (): number => 1; out.push(v()); g = () => { out.push(v()); }; } { var v: any = (): number => 2; out.push(v()); } g(); };
const line: string[] = [];
for (const [name, f] of [["function", inFunction], ["parameter", ofParameter], ["arrow", inArrow]] as [string, any][]) { const o: any[] = []; try { f(0, o); } catch (e: any) { o.push(e.name); } line.push(name + "=" + o.join()); }
const op: number = line.length - 3;
try { let g: any; { var v: any = (): number => 1; out.push(v()); g = () => { out.push(v()); }; } { var v: any = (): number => 2; out.push(v()); } g(); } catch (e: any) { out.push(e.name); }
line.push("module=" + out.join());
console.log(line.join(" "));
