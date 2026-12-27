// Parameter lists in which no default can read a parameter before it has a value.
function numbers(a: number, b: number = 3, c: number = 4): number { return a + b * c; }
function anys(a: any, b: any = 3, c: any = "s", d: any = {}, e: any = []) { return [a, b, c, d, e]; }
function earlier(a: any, b: any = a + 1, c: any = (() => a + b)()) { return [a, b, c]; }
function closureDefault(v: any, f: any = (x: any) => x + 1) { return f(v); }
function readsLaterAfterwards(f: any = () => b, b: any = 3) { return f(); }
function sameName(a: any = [1, 2].map((b) => b + 1), b: any = 3) { return [a, b]; }
function pattern([a, b = 2]: any = [1], { c }: any = { c: a + b }, d: any = c) { var e = d; return [a, b, c, e]; }
function redeclared(a: any = 1, b: any = a) { var b: any; const before = b; var b: any = 5; return [before, b]; }
function rest(a: any = 1, ...r: any[]) { return [a, r.length]; }
function captured(n: any = 5) { return [() => ++n, () => n]; }
const arrow = (a: any, b: any = a) => [a, b];
class P { x: number; y: number; constructor(x: number = 1, y: number = 2) { this.x = x; this.y = y; } add(n: number = 1) { return this.x + this.y + n; } static of(x: any = 7) { return new P(x); } }
function* gen(a: any = 1, b: any = a) { yield a; yield b; }
async function waits(a: any = 1, b: any = a) { await null; return [a, b]; }
let sum = 0;
for (let i = 0; i < 1000; i++) sum += numbers(i) + new P(i).add() + closureDefault(i) + readsLaterAfterwards(undefined, i);
console.log(sum, JSON.stringify([anys(1), earlier(1), sameName(), pattern(), redeclared(), rest(undefined, 1), arrow(1), P.of().add(), [...gen()]]));
const [up, get] = captured(); up(); console.log(get());
waits().then((v) => console.log(v.join()));
