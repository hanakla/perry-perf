// Calls the exported functions of a library that holds builtin classes in top-level consts.
import { make, count, hostOf, param, bytesOf, textOf, sizeOf, hostArrow, Link } from "./new_lib.ts";
const at = "http://a.b:81/c/d?x=1&y=2#h";
const bytes = new Uint8Array([104, 105]);
const words = ["a", "b", "a", "c", "b", "a"];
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
form("new M()", 50000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += make().size + 1; return t; });
form("new M(), 6 words", 10000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += count(words); return t; });
form("new U(s), exported function", 3000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += hostOf(at).length; return t; });
form("new U(s), exported arrow", 3000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += hostArrow(at).length; return t; });
form("new U(s), constructor of a class", 3000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += new Link(at).port().length; return t; });
form("new Params(s)", 5000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += param("a=1&b=2", "b")!.length; return t; });
form("new Encoder()", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += bytesOf("ab").length; return t; });
form("new Decoder()", 20000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += textOf(bytes).length; return t; });
form("new NodeBlob()", 3000, (n) => { let t = 0; for (let i = 0; i < n; i++) t += sizeOf("ab"); return t; });
report();
