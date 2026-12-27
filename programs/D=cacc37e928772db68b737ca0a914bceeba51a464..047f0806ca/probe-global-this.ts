const t = (n: string, f: () => unknown): string => { try { return n + "=" + String(f()); } catch (e) { return n + "=" + (e as Error).name + "/" + ((e as Error).message.match(/'(.*?)'/)?.[1] ?? ""); } };
const all = () => [t("math", () => gMath()), t("newUrl", () => gUrl()), t("read", () => gRead()), t("json", () => gJson()), t("keys", () => gKeys()), t("response", () => gResponse())];
const early = all();
const g = globalThis;
function gMath() { return g.Math.max(1, 2); }
function gUrl() { return new g.URL("http://a.b/c").pathname; }
function gRead() { return typeof g.URL; }
function gJson() { return g.JSON.stringify([1]); }
function gKeys() { return g.Object.keys({ a: 1 }).length; }
function gResponse() { return g.Response.json(1).status; }
const got = [...early, ...all()];
const want = "math=ReferenceError/g newUrl=ReferenceError/g read=ReferenceError/g json=ReferenceError/g keys=ReferenceError/g response=ReferenceError/g math=2 newUrl=/c read=function json=[1] keys=1 response=200".split(" ");
const wrong = got.map((g, i) => (g === want[i] ? "" : (i < got.length / 2 ? "early:" : "late:") + g.slice(0, 22))).filter((g) => g);
console.log(got.length + " results, wrong: " + wrong.join(" "));
