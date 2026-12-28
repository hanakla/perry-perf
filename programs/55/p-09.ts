// An array pattern that stops early closes a generator with its `return`: the
// `finally` blocks run, whatever they do, and the binding is already made.
const log: string[] = [];
const note = (label: string): void => { log.push(label); };
const flush = (name: string): void => { console.log(name, log.splice(0).join(" | ")); };
const attempt = (name: string, f: () => void): void => {
  try { f(); note("end"); } catch (e) { note(`caught ${e instanceof TypeError ? e.name : (e as Error).message}`); }
  flush(name);
};
let a: any, b: any;

function* plain() { yield 1; yield 2; yield 3; }
attempt("no finally", () => {
  const it = plain();
  [a, b] = it;
  note(`${a} ${b} then ${JSON.stringify(it.next())}`);
});
function* cleans() { try { yield 1; yield 2; } finally { note("finally"); } }
attempt("finally", () => { [a] = cleans(); note(`${a}`); });
attempt("declaration", () => { const [x = 5, y = 6] = cleans(); note(`${x} ${y}`); });
attempt("not started", () => { const [] = cleans(); });
attempt("exhausted", () => { [a, b, b] = cleans(); note(`${a} ${b}`); });

function* yields() { try { yield 1; } finally { note("before"); yield 2; note("after"); } }
attempt("finally yields", () => {
  const it = yields();
  [a] = it;
  note(`${a} then ${JSON.stringify(it.next())} ${JSON.stringify(it.next())}`);
});
function* returns() { try { yield 1; yield 2; } finally { note("finally"); return 9; } }
attempt("finally returns", () => { const it = returns(); [a] = it; note(`${a} then ${JSON.stringify(it.next())}`); });
function* throws() { try { yield 1; } finally { throw new Error("from finally"); } }
attempt("finally throws", () => { [a] = throws(); });
function* inner() { try { yield 1; yield 2; } finally { note("inner"); } }
function* outer() { try { yield* inner(); } finally { note("outer"); } }
attempt("delegates", () => { [a] = outer(); });
const objects = { next: () => ({ value: 7, done: false }), return: (v: any) => { note(`return ${v}`); return { done: true }; } };
function* overObject() { yield* { [Symbol.iterator]: () => objects } as any; }
for (let i = 0; i < 20; i++) note(`${i}`);
flush("tail");
