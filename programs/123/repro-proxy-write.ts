class Body { x: number; constructor(x: number) { this.x = x; } }
function fill(bs: number[]): void { for (let i = 0; i < bs.length; i++) bs[i] = i * 10; }
function setAt(bs: Body[], i: number, b: Body): void { bs[i] = b; }
function sumNumsCopy(src: number[], dst: number[]): void { for (let i = 0; i < src.length; i++) dst[i] = src[i] + 1; }
const t = [1, 2, 3];
const writes: string[] = [];
const p = new Proxy(t, { set(o: any, k: any, v: any) { writes.push(String(k)); o[k] = v; return true; } });
fill(p);
console.log("fill", t.join(","), writes.join(","));
const bodies = [new Body(1), new Body(2)];
setAt(new Proxy(bodies, {}), 1, new Body(9));
console.log("setAt", bodies[1].x);
const dst = [0, 0, 0];
sumNumsCopy([5, 6, 7], new Proxy(dst, {}));
console.log("copy", dst.join(","));
