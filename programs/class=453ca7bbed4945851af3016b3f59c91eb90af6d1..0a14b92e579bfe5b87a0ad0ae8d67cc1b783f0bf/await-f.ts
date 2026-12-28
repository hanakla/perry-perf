// An argument, a stored value or a computed name that awaits: the class is read first, and nothing else runs.
let ran = "";
const step = async (s: string) => { ran += s; return 1; };
const t = async (f: () => Promise<any>): Promise<string> => { ran = ""; try { return String(await f()) + ran; } catch (e) { return (e as Error).name[0] + ran; } };
const early = [t(() => decl()), t(() => expr()), t(() => store()), t(() => storeDecl()), t(() => names()), t(() => plain())];
class Decl { static n = 0; x: number; constructor(x: number) { this.x = x; } }
const Expr = class { static n = 0; x: number; constructor(x: number) { this.x = x; } };
async function decl() { return new Decl(await step("d")).x; }
async function expr() { return new Expr(await step("e")).x; }
async function store() { Expr.n = await step("s"); return Expr.n; }
async function storeDecl() { Decl.n = await step("t"); return Decl.n; }
async function names() { class D extends Decl { static [await step("k")] = 1; } return new D(2).x; }
async function plain() { class D extends Decl {} return new D(await step("p")).x; }
(async () => {
  const first = await Promise.all(early);
  const late = [];
  for (const f of [decl, expr, store, storeDecl, names, plain]) late.push(await t(f));
  console.log(first.join(" "), "|", late.join(" "));
})();
