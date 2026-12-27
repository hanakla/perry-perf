let sink = 0;
function time(name: string, n: number, f: () => any) {
  for (let i = 0; i < n; i++) { const r = f(); if (r) sink++; }
  let best = Infinity;
  for (let rep = 0; rep < 5; rep++) {
    const t0 = process.hrtime.bigint();
    for (let i = 0; i < n; i++) { const r = f(); if (r) sink++; }
    const ns = Number(process.hrtime.bigint() - t0) / n;
    if (ns < best) best = ns;
  }
  console.log(`${name}  ${best.toFixed(1)} ns`);
}

const N = 4000;
const u0 = new Uint8Array(0);
const u1 = new Uint8Array([7]);
const u8 = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
const u64 = new Uint8Array(64).fill(3);
const u1000 = new Uint8Array(1000).fill(3);
const f8 = new Float64Array([1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5, 8.5]);
const f1000 = new Float64Array(1000).fill(1.5);
const i32 = new Int32Array([1, 2, 3, 4, 5, 6, 7, 8]);
const buf = Buffer.from([1, 2, 3, 4, 5, 6, 7, 8]);
const ab = new ArrayBuffer(8);
const dv = new DataView(ab);
const named: any = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
named.label = "x";
const arr = [1, 2, 3, 4, 5, 6, 7, 8];
const str = "abcdefgh";
const args = (function (..._r: number[]) { return arguments; })(1, 2, 3, 4, 5, 6, 7, 8);
const indexed: any = { 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8 };

time("spread Uint8Array 0", N, () => ({ ...u0 }));
time("spread Uint8Array 1", N, () => ({ ...u1 }));
time("spread Uint8Array 8", N, () => ({ ...u8 }));
time("spread Uint8Array 64", N / 8, () => ({ ...u64 }));
time("spread Uint8Array 1000", N / 80, () => ({ ...u1000 }));
time("spread Float64Array 8", N, () => ({ ...f8 }));
time("spread Float64Array 1000", N / 80, () => ({ ...f1000 }));
time("spread Int32Array 8", N, () => ({ ...i32 }));
time("spread Buffer 8", N, () => ({ ...buf }));
time("spread ArrayBuffer", N, () => ({ ...ab }));
time("spread DataView", N, () => ({ ...dv }));
time("spread Uint8Array 8 with a named key", N, () => ({ ...named }));
time("spread a: 1 then Uint8Array 8", N, () => ({ a: 1, ...u8 }));
time("spread Array 8", N, () => ({ ...arr }));
time("spread string 8", N, () => ({ ...(str as any) }));
time("spread arguments 8", N, () => ({ ...(args as any) }));
time("spread object of 8 index keys", N, () => ({ ...indexed }));
time("assign Uint8Array 0", N, () => Object.assign({}, u0));
time("assign Uint8Array 8", N, () => Object.assign({}, u8));
time("assign Float64Array 8", N, () => Object.assign({}, f8));
time("assign Buffer 8", N, () => Object.assign({}, buf));
time("assign ArrayBuffer", N, () => Object.assign({}, ab));
time("assign DataView", N, () => Object.assign({}, dv));
time("assign Array 8", N, () => Object.assign({}, arr));
time("assign string 8", N, () => Object.assign({}, str));

// The steps of one copy of 8 elements, each on its own.
const keys = ["0", "1", "2", "3", "4", "5", "6", "7"];
const isEnumerable = Object.prototype.propertyIsEnumerable;
for (const [name, src] of [["Uint8Array", u8], ["Float64Array", f8], ["Buffer", buf]] as [string, any][]) {
  time(`step ${name}: Reflect.ownKeys`, N, () => Reflect.ownKeys(src));
  time(`step ${name}: getOwnPropertyNames`, N, () => Object.getOwnPropertyNames(src));
  time(`step ${name}: getOwnPropertySymbols`, N, () => Object.getOwnPropertySymbols(src));
  time(`step ${name}: 8 getOwnPropertyDescriptor`, N, () => { let r: any; for (let i = 0; i < 8; i++) r = Reflect.getOwnPropertyDescriptor(src, keys[i]); return r; });
  time(`step ${name}: 8 propertyIsEnumerable`, N, () => { let r: any; for (let i = 0; i < 8; i++) r = isEnumerable.call(src, keys[i]); return r; });
  time(`step ${name}: 8 Reflect.get`, N, () => { let r: any; for (let i = 0; i < 8; i++) r = Reflect.get(src, keys[i]); return r; });
  time(`step ${name}: 8 reads by number`, N, () => { let r: any; for (let i = 0; i < 8; i++) r = src[i]; return r; });
}
time("step target: 8 adds by string", N, () => { const o: any = {}; for (let i = 0; i < 8; i++) o[keys[i]] = i; return o; });
time("step target: 8 adds by number", N, () => { const o: any = {}; for (let i = 0; i < 8; i++) o[i] = i; return o; });
time("step target: 8 defineProperty", N / 4, () => { const o: any = {}; for (let i = 0; i < 8; i++) Object.defineProperty(o, keys[i], { value: i, writable: true, enumerable: true, configurable: true }); return o; });
if (sink === 0) console.log("sink");
