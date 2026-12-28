// A module with a top-level await.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name[0]; } };
await 0;
const make = () => new Box(1).x;
function read() { return Box.n; }
const a = t(make), b = t(read), c = t(() => rate);
class Box { static n = 5; static own = t(() => new Box(3).x); x: number; constructor(x: number) { this.x = x; } }
await 0;
const rate = 4;
console.log(a, b, c, "|", Box.own, t(make), t(read), rate);
export {};
