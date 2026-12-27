const out: string[] = [];
const show = (name: string, v: any) => out.push(name + "=" + v);
const run = (name: string, f: () => any) => { try { show(name, f()); } catch (e: any) { show(name, e.name); } };
function decl(a: any = (() => b)(), b: any = 3) { return a; }
const arrow = (a: any = (() => b)(), b: any = 3) => a;
const expr = function (a: any = (() => b)(), b: any = 3) { return a; };
class K {
  v: any;
  constructor(a: any = (() => b)(), b: any = 3) { this.v = a; }
  m(a: any = (() => b)(), b: any = 3) { return a; }
  static s(a: any = (() => b)(), b: any = 3) { return a; }
  #p(a: any = (() => b)(), b: any = 3) { return a; }
  p() { return this.#p(); }
  set d(a: any = (() => a)()) { this.v = a; }
}
const o = { m(a: any = (() => b)(), b: any = 3) { return a; } };
function* gen(a: any = (() => b)(), b: any = 3) { yield a; }
async function wait(a: any = (() => b)(), b: any = 3) { return a; }
function rest(a: any = (() => r)(), ...r: any[]) { return a; }
function own(a: any = (() => a)()) { return a; }
function store(a: any = (() => { b = 1; return "stored"; })(), b: any = 3) { return a; }
function storePattern(a: any = (() => { x = 1; return "stored"; })(), [x]: any = [3]) { return a; }
run("setter", () => { const k = new K(0); k.d = undefined; return k.v; });
run("object", () => o.m()); run("generator", () => gen().next().value); run("rest", () => rest()); run("own", () => own());
wait().then((v) => show("async", v), (e) => show("async", e.name)).then(() => console.log(out.join(" ")));
