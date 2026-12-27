const t = (n: string, f: () => unknown): string => { try { return n + "=" + String(f()); } catch (e) { return n + "=" + (e as Error).name + "/" + ((e as Error).message.match(/'(.*?)'/)?.[1] ?? ""); } };
const all = () => [t("read", () => read()), t("revoke", () => end()), t("readAfter", () => read())];
const early = all();
const { proxy, revoke } = Proxy.revocable({ a: 1 }, {});
function read() { return proxy.a; }
function end() { return revoke(); }
let list = Array.isArray;
const copied = Object.keys;
const copy2 = copied;
const isList = Array.isArray;
const isList2 = isList;
const more = () => [t("reassigned", () => list([1])), t("copyKeys", () => copy2({ a: 1 }).length), t("copyIsArray", () => isList2([1]))];
const first = more();
list = ((v: unknown) => "mine") as any;
const got = [...early, ...all(), ...first, ...more()];
const want = "read=ReferenceError/proxy revoke=ReferenceError/revoke readAfter=ReferenceError/proxy read=1 revoke=undefined readAfter=TypeError/get reassigned=true copyKeys=1 copyIsArray=true reassigned=mine copyKeys=1 copyIsArray=true".split(" ");
const wrong = got.map((g, i) => (g === want[i] ? "" : (i < got.length / 2 ? "early:" : "late:") + g.slice(0, 22))).filter((g) => g);
console.log(got.length + " results, wrong: " + wrong.join(" "));
