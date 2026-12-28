// Default values that read a class, each called before and after its declaration.
const t = (f: () => unknown): string => { try { return String(f()); } catch (e) { return (e as Error).name + ":" + (e as Error).message; } };
const log: string[] = [];
const uses: [string, () => unknown][] = [
  ["construct", () => construct()],
  ["given", () => construct(7)],
  ["static", () => readStatic()],
  ["number", () => withNumber(3)],
  ["closure", () => closure()],
  ["closure kept", () => typeof closureKept()],
  ["function", () => viaFunction()],
  ["nested", () => nested()],
  ["nested own", () => nestedOwn()],
  ["nested captured", () => nestedCaptured()],
  ["captured in a body", () => capturedInBody(4)],
  ["order", () => order()],
  ["object", () => destructured({})],
  ["method", () => new Holder().method()],
  ["arrow", () => arrow()],
  ["assign", () => assign()],
];
const arrow = (n = new C().x) => n + 1;
let held = 0;
class Holder { method(n = new C().x) { return n; } }
function make() { return new C(); }
function construct(n = new C().x) { return n; }
function readStatic(n = C.n) { return n; }
function withNumber(a: number, n = new C().x) { return a * 2 + n; }
function closure(g = () => new C().x) { return g(); }
function closureKept(g = () => new C().x) { return g; }
function viaFunction(n = make().x) { return n; }
function nested(D: any = class extends C {}) { return new D().x; }
function nestedOwn(D: any = class E extends C { static self = () => E; }) { return D.self() === D && new D().x; }
function nestedCaptured(k = 3, D: any = class extends C { y = k; }) { const d = new D(); return d.x + d.y; }
function capturedInBody(k: number) { const D = class extends C { y = k; }; const d = new D(); return d.x + d.y; }
let ran = 0, stored: any;
const step = async (n: number) => { ran++; return n; };
async function awaited() { stored = new (C as any)(await step(1)); return stored.x; }
const early = awaited().then(String, String);
function order(a = log.push("a"), n = new C().x, b = log.push("b")) { return a + n + b; }
function destructured({ n = new C().x }: { n?: number }) { return n; }
function assign() { held = new C().x; return held; }
const run = (when: string) => { for (const [name, use] of uses) console.log(when, name, t(use)); console.log(when, "log", log.splice(0).join()); };
run("before");
const C = class { static n = 1; x = 2; };
run("after");
run("again");
early.then(async (first) => { console.log("await", first, ran, await awaited(), ran); });
