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
function* cleans() { try { yield 1; yield 2; } finally { note("finally"); } }
function* yields() { try { yield 1; } finally { note("before"); yield 2; note("after"); } }
function* returns() { try { yield 1; yield 2; } finally { note("finally"); return 9; } }
function* throws() { try { yield 1; } finally { throw new Error("from finally"); } }
function* inner() { try { yield 1; yield 2; } finally { note("inner"); } }
function* outer() { try { yield* inner(); } finally { note("outer"); } }
const objects = { next: () => ({ value: 7, done: false }), return: (v: any) => { note(`return ${v}`); return { done: true }; } };
function* overObject() { yield* { [Symbol.iterator]: () => objects } as any; }
function* closesItself(): any { try { yield 1; } finally { try { self.return(); } catch (e) { note((e as Error).name); } } }
let self: any;
const target = { set x(_: any) { throw new Error("setter"); } };
function* patched() { try { yield 1; } finally { note("finally"); } }
class Range { to: number; constructor(to: number) { this.to = to; } *[Symbol.iterator]() { try { for (let i = 0; i < this.to; i++) yield i; } finally { note("range"); } } }
for (let round = 0; round < 20; round++) {
attempt("own return", () => {
  const it: any = cleans();
  it.return = function (...args: any[]) { note(`own ${this === it} ${args.length}`); return {}; };
  [a] = it;
});
attempt("own return is not an object", () => { const it: any = cleans(); it.return = () => 1; [a] = it; });
attempt("own return is undefined", () => { const it: any = cleans(); it.return = undefined; [a] = it; });
attempt("next as return", () => { const it: any = cleans(); it.return = it.next; [a] = it; note(JSON.stringify(it.next())); });
attempt("return of another generator", () => {
  const it: any = cleans();
  it.return = cleans().return.bind(plain());
  [a] = it;
  note(JSON.stringify(it.next()));
});
}
console.log('all rounds');
