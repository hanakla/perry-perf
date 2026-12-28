// The class is read before its argument awaits.
let ran = "";
const step = async (n: number) => { ran += n; return n; };
const t = async (f: () => Promise<any>): Promise<string> => { ran = ""; let r: string; try { r = String(await f()); } catch (e) { r = (e as Error).name[0]; } return r + ran; };
const forms = [async () => new C(await step(1)).x, async () => { C.n = await step(2); return C.n; }, async () => C.twice(await step(3)), async () => { const o = new C(await step(4)); return o instanceof C; }];
let out = "";
const all = async () => { for (const f of forms) out += " " + (await t(f)); };
const early = t(forms[0]).then((a) => t(forms[1]));
const first = [forms[0](), forms[1](), forms[2](), forms[3]()].map((p) => p.then((v) => String(v), (e) => (e as Error).name[0]));
class C { static n = 0; x: number; constructor(x: number) { this.x = x; } static twice(n: number) { return n * 2; } }
Promise.all(first).then(async (r) => { await all(); console.log(r.join(" "), "|", out); });
