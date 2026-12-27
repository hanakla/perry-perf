const t = (n: string, f: () => unknown): string => { try { return n + "=" + String(f()); } catch (e) { return n + "=" + (e as Error).name + "/" + ((e as Error).message.match(/'(.*?)'/)?.[1] ?? ""); } };
class Headers { mine = 1; }
const all = () => [t("shadowedHeaders", () => makeH()), t("request", () => makeR()), t("canParse", () => can()), t("parse", () => parse()), t("chainUrl", () => chainU()), t("chainJson", () => chainJ()), t("chainSearch", () => chainS()), t("chainParams", () => chainP()), t("stringify", () => stringify()), t("copy", () => copy()), t("sub", () => sub()), t("subParams", () => subP()), t("instanceof", () => inst())];
const early = all();
const NativeHeaders = globalThis.Headers;
const NativeRequest = globalThis.Request;
const U = globalThis.URL;
const U2 = U;
const P = globalThis.URLSearchParams;
function makeH() { const h: any = new NativeHeaders({ a: "1" }); return h.get("a") + h.mine; }
function makeR() { return new NativeRequest("http://a.b/").method; }
function can() { return U.canParse("http://a.b"); }
function parse() { return U.parse("http://a.b/q")!.pathname; }
function chainU() { return new U("http://a.b/c").toString(); }
function chainJ() { return new U("http://a.b/c").toJSON(); }
function chainS() { return new U("http://a.b/c?d=4").searchParams.get("d"); }
function chainP() { return new P("x=1").toString(); }
function stringify() { return JSON.stringify(new U("http://a.b/c")); }
function copy() { return new U2("http://a.b/c").pathname; }
function sub() { class X extends U {} return new X("http://a.b/s").pathname; }
function subP() { class Y extends P {} return new Y("x=5").get("x"); }
function inst() { return ({}) instanceof U; }
const got = [...early, ...all()];
const want = "shadowedHeaders=ReferenceError/NativeHeaders request=ReferenceError/NativeRequest canParse=ReferenceError/U parse=ReferenceError/U chainUrl=ReferenceError/U chainJson=ReferenceError/U chainSearch=ReferenceError/U chainParams=ReferenceError/P stringify=ReferenceError/U copy=ReferenceError/U2 sub=ReferenceError/U subParams=ReferenceError/P instanceof=ReferenceError/U shadowedHeaders=1undefined request=GET canParse=true parse=/q chainUrl=http://a.b/c chainJson=http://a.b/c chainSearch=4 chainParams=x=1 stringify=\"http://a.b/c\" copy=/c sub=/s subParams=5 instanceof=false".split(" ");
const wrong = got.map((g, i) => (g === want[i] ? "" : (i < got.length / 2 ? "early:" : "late:") + g.slice(0, 22))).filter((g) => g);
console.log(got.length + " results, wrong: " + wrong.join(" "));
