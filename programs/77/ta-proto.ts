let line = "";
function* reversed(this: any): Generator<any> { for (let i = this.length - 1; i >= 0; i--) yield this[i]; }
const source: any = new Uint8Array([1, 2, 3]); Object.setPrototypeOf(source, Object.create(Uint8Array.prototype, { [Symbol.iterator]: { value: reversed } }));
for (const [name, use] of [["spread", (x: any) => [...x]], ["call", (x: any) => ((...r: any[]) => r)(...x)], ["from", (x: any) => Array.from(x)], ["mapped", (x: any) => Array.from(x, (v: any) => v * 10)], ["pattern", (x: any) => { const [a, ...r] = x; return [a, r.length]; }], ["loop", (x: any) => { let s = ""; for (const v of x) s += v; return s; }]] as [string, (x: any) => any][]) line += `${name[0]}${name[1]} ${String(use(source))}; `;
console.log(line);
