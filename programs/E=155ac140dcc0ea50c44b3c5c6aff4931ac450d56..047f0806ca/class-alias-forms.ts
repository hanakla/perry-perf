// The forms whose lowering looks at what a `new` returns, with every alias declared first.
import * as buffer from "node:buffer";
const U = globalThis.URL;
const Params = globalThis.URLSearchParams;
const Encoder = globalThis.TextEncoder;
const Decoder = globalThis.TextDecoder;
const NodeBlob = buffer.Blob;
const NodeFile = buffer.File;

const at = "http://user@a.b:81/c/d?x=1&y=2#h";
function uRead(s: string) { return new U(s).href + new U(s).searchParams.get("y"); }
function uLocal(s: string) { const u = new U(s); u.pathname = "/z"; u.searchParams.set("x", "3"); return u.toString() + u.port; }
function uBase(s: string) { return new U("../e", s).pathname; }
function uText(s: string) { return new U(s).toString() + `${new U(s)}` + String(new U(s)); }
function uJson(s: string) { return JSON.stringify(new U(s)) + JSON.stringify({ u: new U(s) }) + new U(s).toJSON(); }
function uTruthy(s: string) { return new U(s) ? "yes" : "no"; }
function uReassign(s: string) { let u: any = null; u = new U(s); return u.host; }
function uInstance(s: string) { return new U(s) instanceof URL; }
function uPattern(s: string) { const { host, hash } = new U(s); return host + hash; }
function uTry(s: string) { try { return new U(s).host; } catch (e) { return (e as Error).name; } }
class Link { url: URL; constructor(s: string) { this.url = new U(s); } get host() { return this.url.host; } }
function pRead(s: string) { return new Params(s).get("b") + new Params(s).toString(); }
function pForOf(s: string) { let t = ""; for (const [k, v] of new Params(s)) t += k + v; return t; }
function pSpread(s: string) { return [...new Params(s)].length + [...new Params(s).keys()].join(); }
function pLocal() { const p = new Params({ a: "1" }); p.append("b", "2"); return p.toString() + p.has("a"); }
function pMap(s: string) { return Object.fromEntries(new Params(s)); }
function eRead(s: string) { return new Encoder().encode(s).length + new Encoder().encode(s)[0]; }
function eLocal(s: string) { const e = new Encoder(); const b = e.encode(s); return b.byteLength + e.encoding; }
function dRead(b: Uint8Array) { return new Decoder().decode(b) + new Decoder("utf-8", { fatal: true }).decode(b); }
function dLocal(b: Uint8Array) { const d = new Decoder("latin1"); return d.decode(b) + d.encoding + d.fatal; }
async function bRead() { const b = new NodeBlob(["ab", "c"], { type: "text/plain" }); return b.size + b.type + (await b.text()) + (await new NodeBlob(["q"]).text()); }
function fRead() { const f = new NodeFile(["abc"], "n.txt"); return f.name + f.size; }

const bytes = new Uint8Array([104, 105]);
for (const f of [uRead, uLocal, uBase, uText, uJson, uTruthy, uReassign, uInstance, uPattern, uTry]) console.log(f.name, f(at));
console.log(uTry("nope"), new Link(at).host, pLocal(), fRead());
for (const f of [pRead, pForOf, pSpread, pMap]) console.log(f.name, f("a=1&b=2"));
console.log(eRead("hé"), eLocal("hé"), dRead(bytes), dLocal(bytes), await bRead());
