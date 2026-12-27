// transfer the buffer of the source in Symbol.species (ctor); the kinds are read
const found: string[][] = []
const check = (label: string, run: () => string) => {
  let got = ''
  try { got = run() } catch (e: any) { got = e.name }
  found.push([label, got])
}
if (Float32Array.prototype.constructor !== Float32Array) throw new Error()
if (Float64Array.prototype.constructor !== Float64Array) throw new Error()
if (Int16Array.prototype.constructor !== Int16Array) throw new Error()
if (Int8Array.prototype.constructor !== Int8Array) throw new Error()
if (Uint8Array.prototype.constructor !== Uint8Array) throw new Error()
Object.defineProperty(Uint32Array.prototype, 'constructor', { value: Int32Array, configurable: true })
let act: any = undefined
const once = () => { const f = act; act = undefined; if (f) f() }
const Make: any = function (...args: any[]) { once(); return new (Uint16Array as any)(...args) }
Object.defineProperty(Object.getPrototypeOf(Uint32Array), Symbol.species, { configurable: true, get() { return Make } })
check('map', () => {
  const b: any = new ArrayBuffer(16, { maxByteLength: 32 }); const a: any = new Float32Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  act = () => b.transfer()
  const r: any = a.map((v: any) => { log.push(String(v)); return v === undefined ? 0 : v })
  return log.join() + '/' + r.length + '/' + r.join()
})
check('filter', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  act = () => b.transfer()
  const r: any = a.filter((v: any) => { log.push(String(v)); return true })
  return log.join() + '/' + r.length + '/' + r.join()
})
check('slice', () => {
  const b: any = new ArrayBuffer(8, { maxByteLength: 16 }); const a: any = new Int16Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  act = () => b.transfer()
  const r: any = a.slice(0)
  return log.join() + '/' + r.length + '/' + r.join()
})
check('subarray', () => {
  const b: any = new ArrayBuffer(4, { maxByteLength: 8 }); const a: any = new Int8Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  act = () => b.transfer()
  const r: any = a.subarray(0, 2)
  return log.join() + '/' + r.length + '/' + r.join()
})
check('u8 map', () => {
  const b: any = new ArrayBuffer(4, { maxByteLength: 8 }); const a: any = new Uint8Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  act = () => b.transfer()
  const r: any = a.map((v: any) => { log.push(String(v)); return v === undefined ? 0 : v })
  return log.join() + '/' + r.length + '/' + r.join()
})
check('u8 slice', () => {
  const b: any = new ArrayBuffer(4, { maxByteLength: 8 }); const a: any = new Uint8Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  act = () => b.transfer()
  const r: any = a.slice(0)
  return log.join() + '/' + r.length + '/' + r.join()
})

const expected: Record<string, string> = {"map": "undefined,undefined,undefined,undefined/4/0,0,0,0", "filter": "1,2,3,4/4/1,2,3,4", "slice": "TypeError", "subarray": "TypeError", "u8 map": "undefined,undefined,undefined,undefined/4/0,0,0,0", "u8 slice": "TypeError"}
const wrong = found.filter(([label, got]) => expected[label] !== got)
for (const [label, got] of wrong) console.log(label, 'got', got, 'expected', expected[label])
console.log(`${wrong.length} of ${found.length} wrong: ${wrong.map((w) => w[0]).join()}`)
