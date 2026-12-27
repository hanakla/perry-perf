// The call of forEach on receivers that the compiler knows more or less about.
const pick = (x: any): any => x;
const f = (v: any): void => { total += Number(v); };
let total = 0;
function untypedMap(): void { const m = new Map(); m.set(1, 2); m.forEach(f); }
function untypedSet(): void { const s = new Set(); s.add(3); s.forEach(f); }
function anyMap(m: any): void { m.forEach(f); }
function typedMap(): void { const m = new Map<number, number>([[1, 4]]); m.forEach(f); }
function withThis(m: any): void { m.forEach(f, 1); }
untypedMap(); untypedSet(); anyMap(pick(new Map([[1, 5]]))); typedMap(); withThis(pick(new Set([6])));
console.log(total);
