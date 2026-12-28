const out: any[] = [];
function collect(n: number): number[] { const res: number[] = []; for (let i = 0; i < n; i++) res.push(i * 2); return res; }
function inFunction(op: number, out: any[]): void { let g: any; { var v: any = [{ x: 1 }, { x: 10 }]; out.push(v[0].x + v[1].x); g = () => { out.push(v[0].x); }; } { var v: any = [{ x: 2 }, { x: 20 }]; out.push(v[0].x + v[1].x); } g(); }
function ofParameter(op: number, out: any[], v: any): void { let g: any; { var v: any = [{ x: 1 }, { x: 10 }]; out.push(v[0].x + v[1].x); g = () => { out.push(v[0].x); }; } { var v: any = [{ x: 2 }, { x: 20 }]; out.push(v[0].x + v[1].x); } g(); }
const inArrow = (op: number, out: any[]): void => { let g: any; { var v: any = [{ x: 1 }, { x: 10 }]; out.push(v[0].x + v[1].x); g = () => { out.push(v[0].x); }; } { var v: any = [{ x: 2 }, { x: 20 }]; out.push(v[0].x + v[1].x); } g(); };
const line: string[] = [];
for (const [name, f] of [["function", inFunction], ["parameter", ofParameter], ["arrow", inArrow]] as [string, any][]) { const o: any[] = []; try { f(0, o); } catch (e: any) { o.push(e.name); } line.push(name + "=" + o.join()); }
const op: number = line.length - 3;
try { let g: any; { var v: any = [{ x: 1 }, { x: 10 }]; out.push(v[0].x + v[1].x); g = () => { out.push(v[0].x); }; } { var v: any = [{ x: 2 }, { x: 20 }]; out.push(v[0].x + v[1].x); } g(); } catch (e: any) { out.push(e.name); }
line.push("module=" + out.join());
console.log(line.join(" "));
