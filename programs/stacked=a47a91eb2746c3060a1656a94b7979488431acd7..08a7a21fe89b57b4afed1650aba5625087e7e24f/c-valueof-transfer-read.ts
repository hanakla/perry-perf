// transfer a buffer in the valueOf of what the callback returned; the kinds are read
const found: string[][] = []
const check = (label: string, run: () => string) => {
  let got = ''
  try { got = run() } catch (e: any) { got = e.name }
  found.push([label, got])
}
if (Float32Array.prototype.constructor !== Float32Array) throw new Error()
if (Int16Array.prototype.constructor !== Int16Array) throw new Error()
if (BigUint64Array.prototype.constructor !== BigUint64Array) throw new Error()
if (Int8Array.prototype.constructor !== Int8Array) throw new Error()
if (Uint8Array.prototype.constructor !== Uint8Array) throw new Error()
check('source', () => {
  const b: any = new ArrayBuffer(4, { maxByteLength: 8 }); const a: any = new Int8Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  let calls = 0
  const r: any = a.map((v: any) => { log.push(String(v)); return { valueOf() { if (++calls === 1) b.transfer(); return 9 } } })
  return log.join() + '/' + calls + '/' + r.join()
})
check('u8 source', () => {
  const b: any = new ArrayBuffer(4, { maxByteLength: 8 }); const a: any = new Uint8Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  let calls = 0
  const r: any = a.map((v: any) => { log.push(String(v)); return { valueOf() { if (++calls === 1) b.transfer(); return 9 } } })
  return log.join() + '/' + calls + '/' + r.join()
})
Object.defineProperty(Uint32Array.prototype, 'constructor', { value: Int32Array, configurable: true })
let result: any = undefined
Object.defineProperty(Object.getPrototypeOf(Uint32Array), Symbol.species, { configurable: true, get() { return function () { return result } } })
check('result Float64Array', () => {
  const b: any = new ArrayBuffer(16, { maxByteLength: 32 }); const a: any = new Float32Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const c: any = new ArrayBuffer(32, { maxByteLength: 64 }); const out: any = new Float64Array(c); out[0] = 1; out[1] = 2; out[2] = 3; out[3] = 4;
  result = out
  let calls = 0
  a.map(() => ({ valueOf() { if (++calls === 2) c.transfer(); return 9 } }))
  return calls + '/' + out.length + '/' + (out.length ? out.join() : '')
})
check('result Uint8Array', () => {
  const b: any = new ArrayBuffer(8, { maxByteLength: 16 }); const a: any = new Int16Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const c: any = new ArrayBuffer(4, { maxByteLength: 8 }); const out: any = new Uint8Array(c); out[0] = 1; out[1] = 2; out[2] = 3; out[3] = 4;
  result = out
  let calls = 0
  a.map(() => ({ valueOf() { if (++calls === 2) c.transfer(); return 9 } }))
  return calls + '/' + out.length + '/' + (out.length ? out.join() : '')
})
check('result BigInt64Array', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new BigUint64Array(b); a[0] = 1n; a[1] = 2n; a[2] = 3n; a[3] = 4n;
  const c: any = new ArrayBuffer(32, { maxByteLength: 64 }); const out: any = new BigInt64Array(c); out[0] = 1n; out[1] = 2n; out[2] = 3n; out[3] = 4n;
  result = out
  let calls = 0
  a.map(() => ({ valueOf() { if (++calls === 2) c.transfer(); return 9n } }))
  return calls + '/' + out.length + '/' + (out.length ? out.join() : '')
})

const expected: Record<string, string> = {"source": "1,undefined,undefined,undefined/4/9,9,9,9", "u8 source": "1,undefined,undefined,undefined/4/9,9,9,9", "result Float64Array": "4/0/", "result Uint8Array": "4/0/", "result BigInt64Array": "4/0/"}
const wrong = found.filter(([label, got]) => expected[label] !== got)
for (const [label, got] of wrong) console.log(label, 'got', got, 'expected', expected[label])
console.log(`${wrong.length} of ${found.length} wrong: ${wrong.map((w) => w[0]).join()}`)
