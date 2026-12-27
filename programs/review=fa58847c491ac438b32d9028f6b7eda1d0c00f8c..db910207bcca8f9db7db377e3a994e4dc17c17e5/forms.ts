// Which use of a constant before its declaration throws. The last line has every form.
const all: string[] = [];
const t = (name: string, run: () => unknown): void => {
  let r = "ran";
  try { run(); } catch (e) { r = (e as Error).name.slice(0, 3); }
  all.push(`${name}:${r}`);
};
function add(a: any, b?: any): any { return 1; }
const o: any = {};
class Box { size = 1; set(op: number): void { switch (op) { case 0: const SIZE = "size"; break; default: this[SIZE] = 3; } } }
t("call", () => { const run = (op: number) => { switch (op) { case 0: const f = add; break; default: return f(1, 2); } }; return run(1); });
t("tag", () => { const run = (op: number) => { switch (op) { case 0: const f = add; break; default: return f`a${1}`; } }; return run(1); });
t("callEarly", () => { const early = () => f(1, 2); const r = early(); const f = add; return r + f(1, 2); });
t("key", () => { const run = (op: number) => { switch (op) { case 0: const KEY = "a"; break; default: o[KEY] = 1; } }; run(1); });
t("head", () => { const run = (op: number) => { switch (op) { case 0: const KEY = "a"; break; default: for (o[KEY] of [1, 2]); } }; run(1); });
t("pattern", () => { const run = (op: number) => { switch (op) { case 0: const KEY = "a"; break; default: [o[KEY]] = [1]; } }; run(1); });
t("add", () => { const run = (op: number) => { switch (op) { case 0: const KEY = "a"; break; default: o[KEY] += 1; } }; run(1); });
t("this", () => new Box().set(1));
t("keyEarly", () => { const early = () => { o[KEY] = 1; }; early(); const KEY = "a"; early(); });
t("item", () => { const run = (op: number) => { switch (op) { case 0: const S = [10, 20]; break; default: return S[1]; } }; return run(1); });
t("itemEarly", () => { const early = () => S[1]; const r = early(); const S = [10, 20]; return r + S[0]; });
t("itemHoisted", () => { const r = early(); const S = [10, 20]; function early(): number { return S[1]; } return r + S[0]; });
console.log(all.join(" "));
export {};
