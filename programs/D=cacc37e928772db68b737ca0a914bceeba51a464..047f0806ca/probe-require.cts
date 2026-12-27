const t = (n: string, f: () => unknown): string => { try { return n + "=" + String(f()); } catch (e) { return n + "=" + (e as Error).name + "/" + ((e as Error).message.match(/'(.*?)'/)?.[1] ?? ""); } };
const all = () => [t("path", () => pJoin()), t("destructured", () => dJoin()), t("util", () => uInspect()), t("url", () => uNew()), t("events", () => eNew()), t("member", () => mSep())];
const early = all();
const path = require("node:path");
const { join } = require("node:path");
const util = require("node:util");
const url = require("node:url");
const EventEmitter = require("node:events");
const sep = require("node:path").sep;
function pJoin() { return path.join("a", "b"); }
function dJoin() { return join("a", "b"); }
function uInspect() { return util.format("%s", 1); }
function uNew() { return new url.URL("http://a.b/c").pathname; }
function eNew() { return new EventEmitter().listenerCount("x"); }
function mSep() { return sep; }
const got = [...early, ...all()];
const want = "path=ReferenceError/path destructured=ReferenceError/join util=ReferenceError/util url=ReferenceError/url events=ReferenceError/EventEmitter member=ReferenceError/sep path=a/b destructured=a/b util=1 url=/c events=0 member=/".split(" ");
const wrong = got.map((g, i) => (g === want[i] ? "" : (i < got.length / 2 ? "early:" : "late:") + g.slice(0, 22))).filter((g) => g);
console.log(got.length + " results, wrong: " + wrong.join(" "));
