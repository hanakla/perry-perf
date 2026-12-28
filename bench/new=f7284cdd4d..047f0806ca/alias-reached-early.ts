// The first statement calls the functions, so each `new` through an alias keeps its check.
import * as buffer from "node:buffer";
function name(run: () => unknown) { try { run(); return "no error"; } catch (e) { return (e as Error).name; } }
console.log("sink early", [() => hostSize("a:b"), () => lateUrl("a:b"), () => readParam("b=1"), () => encodeSize("a"), () => decodeSize(new Uint8Array(1)), () => blobSize("a"), () => mapSize()].map(name).join());
const U = globalThis.URL;
const Params = globalThis.URLSearchParams;
const Encoder = globalThis.TextEncoder;
const Decoder = globalThis.TextDecoder;
const NodeBlob = buffer.Blob;
const M = Map;
const at = "http://a.b:81/c/d?x=1&y=2#h";
const bytes = new Uint8Array([104, 105]);
function hostSize(s: string) { return new U(s).host.length; }
function readParam(s: string) { return new Params(s).get("b")!.length; }
function encodeSize(s: string) { return new Encoder().encode(s).length; }
function decodeSize(b: Uint8Array) { return new Decoder().decode(b).length; }
function blobSize(s: string) { return new NodeBlob([s]).size; }
function mapSize() { return new M().size + 1; }
function lateUrl(s: string) { let u: URL | null = null; u = u ?? new U(s); return u.port.length; }
// Prints the time of one call of each form: the best of several short batches.
const forms: [string, number, (n: number) => number][] = [];
function form(name: string, n: number, run: (n: number) => number) { forms.push([name, n, run]); }
function report() {
  for (const [name, n, run] of forms) {
    let best = Infinity;
    for (let r = 0; r < 12; r++) {
      const start = performance.now();
      const got = run(n);
      best = Math.min(best, performance.now() - start);
      if (r === 0) console.log("sink", name, got);
    }
    console.log(`${name} ${((best * 1e6) / n).toFixed(3)} ns`);
  }
}
form("new U(s)", 2000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += hostSize(at); return t; });
form("v ?? new U(s)", 2000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += lateUrl(at); return t; });
form("new Params(s)", 3000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += readParam("a=1&b=2"); return t; });
form("new Encoder()", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += encodeSize("ab"); return t; });
form("new Decoder()", 10000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += decodeSize(bytes); return t; });
form("new NodeBlob()", 3000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += blobSize("ab"); return t; });
form("new M()", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += mapSize(); return t; });
report();
