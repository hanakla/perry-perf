// One form at a time, so that `ran` belongs to it.
let ran = "";
const step = async (s: string) => { ran += s; return 1; };
const t = async (f: () => Promise<any>): Promise<string> => { ran = ""; let r: string; try { r = String(await f()); } catch (e) { r = (e as Error).name[0]; } return r + ran; };
let out = "";
t(async () => new Decl(await step("d")).x).then((r) => { out += r; return t(async () => new Expr(await step("e")).x); }).then((r) => { out += " " + r; console.log(out); });
class Decl { x: number; constructor(x: number) { this.x = x; } }
const Expr = class { x: number; constructor(x: number) { this.x = x; } };
