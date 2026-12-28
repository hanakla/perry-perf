// One line of short answers, so that the report shows those of main too.
const make = (): any => new Float32Array([9, 9])
const own = (b: ArrayBuffer): any => Buffer.isBuffer(make()) ? Buffer.from(b) : new (make().constructor)(b)
const gone = (): any => { const b = new ArrayBuffer(8), x = own(b); b.transfer(); return x }
const t = (f: (a: any) => void): string => {
  const a = make()
  try { f(a); return Array.from(a).join() } catch (e: any) { return e.name[0] + (e.code ? '+code ' : ' ') + e.message.slice(0, 21) }
}
console.log([
  t((a) => a.set([1, 2, 3])), t((a) => a.set(null, -1)), t((a) => a.set(new ArrayBuffer(8))),
  t((a) => a.set(new DataView(new ArrayBuffer(2)))), t(() => gone().set([1])), t((a) => a.set(gone())), t(() => gone().set(null)),
].join('|'))
