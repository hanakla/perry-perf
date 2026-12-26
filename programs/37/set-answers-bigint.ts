// One line of short answers, so that the report shows those of main too.
const big = (): any => new BigInt64Array([9n, 9n])
const f32 = (): any => new Float32Array([9, 9])
const gone = (K: any): any => { const b = new ArrayBuffer(8), x = new K(b); b.transfer(); return x }
const t = (a: any, f: (a: any) => void): string => {
  try { f(a); return Array.from(a).join() } catch (e: any) { return e.name[0] + (e.code ? '+code ' : ' ') + e.message.slice(0, 21) }
}
console.log([
  t(big(), (a) => a.set(new DataView(new ArrayBuffer(2)))), t(big(), (a) => a.set(gone(BigInt64Array))), t(big(), (a) => a.set(gone(Uint8Array))),
  t(big(), (a) => a.set(gone(Float32Array))), t(big(), (a) => a.set(new Uint8Array(3))), t(big(), (a) => a.set(new Float32Array(3))),
  t(f32(), (a) => a.set(gone(BigInt64Array))), t(f32(), (a) => a.set(new BigInt64Array(3))), t(big(), () => gone(BigInt64Array).set([1n])),
].join('|'))
