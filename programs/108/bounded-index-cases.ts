function readAll(a: any[]): string { const out: any[] = []; for (let i = 0; i < a.length; i++) out.push(a[i]); return JSON.stringify(out.map((v) => (v === undefined ? "undefined" : v))); }
function sumNumbers(a: number[]): number { let t = 0; for (let i = 0; i < a.length; i++) t += a[i]; return t; }
function fill(a: any[], v: any): void { for (let i = 0; i < a.length; i++) a[i] = v; }
function fillNumbers(a: number[]): void { for (let i = 0; i < a.length; i++) a[i] = i * 2 + 1; }
function bump(a: number[]): void { for (let i = 0; i < a.length; i++) a[i] = a[i] + 1; }

// Plain arrays.
console.log(readAll([1, "two", { three: 3 }, null, undefined, -0, NaN]));
console.log(sumNumbers([1.5, 2.5, 3]));

// A hole reads through the prototype chain.
const holey: any[] = [1, , 3, , 5];
console.log(readAll(holey));
(Array.prototype as any)[1] = "from prototype";
console.log(readAll(holey));
delete (Array.prototype as any)[1];
console.log(readAll(new Array(3)));

// A getter on an index runs at every read.
const withGetter: any[] = [1, 2, 3];
let reads = 0;
Object.defineProperty(withGetter, 1, { get() { reads++; return "getter " + reads; } });
console.log(readAll(withGetter), reads);

// A Proxy bound to an array type.
const seen: string[] = [];
const proxy = new Proxy([10, 20, 30], {
  get(t, k, r) { seen.push(String(k)); return Reflect.get(t, k, r); },
  set(t, k, v, r) { seen.push("set " + String(k)); return Reflect.set(t, k, v, r); },
});
console.log(readAll(proxy as any[]));
fill(proxy as any[], 4);
console.log(seen.join(","));
console.log(sumNumbers(proxy as number[]));

// A subclass of Array, and an array-like object typed as an array.
class Sub extends Array<any> { extra = "x"; }
const sub = new Sub();
sub.push(1, 2, 3);
console.log(readAll(sub));
fill(sub, "s");
console.log(JSON.stringify(sub), sub.length, sub.extra);
const arrayLike: any = { length: 3, 0: "a", 1: "b", 2: "c" };
console.log(readAll(arrayLike));
fill(arrayLike, "z");
console.log(JSON.stringify(arrayLike));

// A typed array typed as a number array.
const bytes: any = new Uint8Array([250, 251, 252]);
console.log(sumNumbers(bytes));
bump(bytes);
fillNumbers(bytes.subarray(0, 2));
console.log(Array.from(bytes).join(","));

// Values that are not arrays, bound to an array type.
for (const odd of ["abc", 7, true, { length: 2, 0: "x", 1: "y" }, null, undefined] as any[]) {
  try { console.log(readAll(odd)); } catch (e) { console.log((e as Error).constructor.name); }
  try { fill(odd, 1); console.log(typeof odd === "object" && odd !== null ? JSON.stringify(odd) : String(odd)); } catch (e) { console.log((e as Error).constructor.name); }
  try { console.log(sumNumbers(odd)); } catch (e) { console.log((e as Error).constructor.name); }
}

// A length that passes the array's store.
const wide: any[] = new Array(70000);
wide[0] = 1;
wide[69999] = 2;
console.log(readAll(wide).length, sumNumbers([1, 2, 3].concat(new Array(5)) as number[]));
const stretched: any[] = [1, 2, 3];
stretched.length = 5000;
let undefinedCount = 0;
for (let i = 0; i < stretched.length; i++) if (stretched[i] === undefined) undefinedCount++;
console.log(undefinedCount);
fill(stretched, 4);
console.log(stretched.length, stretched[4999], stretched[3]);
const wideNumbers: number[] = new Array(40000);
fillNumbers(wideNumbers);
console.log(wideNumbers.length, wideNumbers[39999], sumNumbers(wideNumbers));

// Stores.
const numbers = [1, 2, 3, 4];
fillNumbers(numbers);
bump(numbers);
console.log(JSON.stringify(numbers));
const anys: any[] = [1, "a", {}, null];
fill(anys, { v: 1 });
console.log(JSON.stringify(anys));
fill(anys, 2.5);
console.log(JSON.stringify(anys));
const mixedNumbers: number[] = [1, 2, 3];
fill(mixedNumbers as any[], "not a number");
console.log(JSON.stringify(mixedNumbers));
fillNumbers(mixedNumbers);
console.log(JSON.stringify(mixedNumbers));

// A store into a hole fills it. The length stays.
const holeTarget: any[] = [1, , 3];
fill(holeTarget, 9);
console.log(JSON.stringify(holeTarget), holeTarget.length, 1 in holeTarget);
const sparse: number[] = new Array(4);
fillNumbers(sparse);
console.log(JSON.stringify(sparse));

// A frozen array rejects the store.
const frozen = Object.freeze([1, 2, 3]) as number[];
try { fillNumbers(frozen); console.log("no throw"); } catch (e) { console.log((e as Error).constructor.name); }
console.log(JSON.stringify(frozen));
const sealed = Object.seal([1, , 3]) as any[];
try { fill(sealed, 7); console.log("no throw"); } catch (e) { console.log((e as Error).constructor.name); }
console.log(JSON.stringify(sealed));

// A setter on an index runs at every store.
const withSetter: any[] = [1, 2, 3];
const stored: any[] = [];
Object.defineProperty(withSetter, 1, { set(v) { stored.push(v); }, get() { return "g"; } });
fill(withSetter, 5);
console.log(JSON.stringify(withSetter), JSON.stringify(stored));

// A setter on the prototype takes the store into a hole.
const protoStored: any[] = [];
Object.defineProperty(Array.prototype, 1, { set(v) { protoStored.push(v); }, get() { return "p"; }, configurable: true });
const holeForProto: any[] = [1, , 3];
fill(holeForProto, 6);
console.log(JSON.stringify(holeForProto), JSON.stringify(protoStored), Object.keys(holeForProto).join(","));
delete (Array.prototype as any)[1];

// Arrays in a module binding and in a closure.
const moduleArray: any[] = [1, 2, 3];
function fillModule(v: any): void { for (let i = 0; i < moduleArray.length; i++) moduleArray[i] = v; }
fillModule({ m: 1 });
console.log(JSON.stringify(moduleArray));
function makeWriter(): [(v: any) => void, () => string] {
  const captured: any[] = [1, 2, 3];
  return [(v) => { for (let i = 0; i < captured.length; i++) captured[i] = v; }, () => JSON.stringify(captured)];
}
const [write, show] = makeWriter();
write("c");
console.log(show());

// Many stores of fresh objects, read back after collections.
const big: any[] = new Array(2000).fill(0);
for (let round = 0; round < 20; round++) {
  for (let i = 0; i < big.length; i++) big[i] = { round, i, text: "v" + i };
}
let check = 0;
for (let i = 0; i < big.length; i++) check += big[i].round + big[i].i + big[i].text.length;
console.log(check);
export {};
