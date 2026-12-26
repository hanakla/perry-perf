const log: string[] = [];
const note = (s: string): void => { log.push(s); };
function* inner() { yield 1; yield 2; }
function* innerFinally() { try { yield 1; yield 2; } finally { note("inner"); } }
const plain = { [Symbol.iterator]: () => ({ next: () => ({ value: 7, done: false }), return: () => ({ done: true }) }) } as any;
let a: any;
function* outer() { yield* plain; }
for (let round = 0; round < 100; round++) {
  const it: any = outer(); a = it.next().value; it.return(undefined);
  note(String(a));
}
console.log("object-by-hand", log.length, log.slice(0, 6).join(" "));
