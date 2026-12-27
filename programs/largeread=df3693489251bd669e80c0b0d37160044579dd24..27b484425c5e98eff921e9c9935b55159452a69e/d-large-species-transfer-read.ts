if (Float64Array.prototype.constructor !== Float64Array || Float32Array.prototype.constructor !== Float32Array) throw new Error()
// transfer a buffer of 8 MiB in Symbol.species
const found: string[][] = []
const check = (label: string, run: () => string) => {
  let got = ''
  try { got = run() } catch (e: any) { got = e.name }
  found.push([label, got])
}
Object.defineProperty(Uint32Array.prototype, 'constructor', { value: Int32Array, configurable: true })
const log: string[] = []
check('map', () => {
  const b: any = new ArrayBuffer(8 << 20); const a: any = new Float64Array(b); a.fill(5)
  Object.defineProperty(Object.getPrototypeOf(Uint32Array), Symbol.species, { configurable: true, get() { if (!b.detached) b.transfer(); return Uint16Array } })
  try { a.map((v: any) => { log.push(String(v)); if (log.length === 3) throw new Error('stop'); return 0 }) } catch (e: any) { log.push(e.message) }
  return log.join()
})

const expected: Record<string, string> = {"map": "undefined,undefined,undefined,stop"}
const wrong = found.filter(([label, got]) => expected[label] !== got)
for (const [label, got] of wrong) console.log(label, 'got', got, 'expected', expected[label])
console.log(`${wrong.length} of ${found.length} wrong: ${wrong.map((w) => w[0]).join()}`)
