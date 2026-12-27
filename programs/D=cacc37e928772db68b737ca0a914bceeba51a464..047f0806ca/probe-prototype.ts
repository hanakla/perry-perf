const t = (n: string, f: () => unknown): string => { try { return n + "=" + String(f()); } catch (e) { return n + "=" + (e as Error).name + "/" + ((e as Error).message.match(/'(.*?)'/)?.[1] ?? ""); } };
class C { m() { return 1; } }
function F(this: any) {}
const all = () => [t("classProtoWrite", () => { writeC(); return (new C() as any).added(); }), t("classProtoRead", () => readC()), t("funcProtoWrite", () => { writeF(); return new (F as any)().z; }), t("arrayProto", () => slice([1, 2])), t("copy", () => { writeC2(); return (new C() as any).added2(); })];
const early = all();
const cp = C.prototype as any;
const cp2 = cp;
const fp = F.prototype;
const ap = Array.prototype;
function writeC() { cp.added = function () { return "w"; }; }
function writeC2() { cp2.added2 = function () { return "w2"; }; }
function readC() { return cp.m.call(null); }
function writeF() { fp.z = 3; }
function slice(a: number[]) { return ap.slice.call(a, 1); }
const got = [...early, ...all()];
const want = "classProtoWrite=ReferenceError/cp classProtoRead=ReferenceError/cp funcProtoWrite=ReferenceError/fp arrayProto=ReferenceError/ap copy=ReferenceError/cp2 classProtoWrite=w classProtoRead=1 funcProtoWrite=3 arrayProto=2 copy=w2".split(" ");
const wrong = got.map((g, i) => (g === want[i] ? "" : (i < got.length / 2 ? "early:" : "late:") + g.slice(0, 22))).filter((g) => g);
console.log(got.length + " results, wrong: " + wrong.join(" "));
