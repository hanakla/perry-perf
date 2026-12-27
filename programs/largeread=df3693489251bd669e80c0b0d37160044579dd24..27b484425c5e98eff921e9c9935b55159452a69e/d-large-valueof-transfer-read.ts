if (Float64Array.prototype.constructor !== Float64Array || Float32Array.prototype.constructor !== Float32Array) throw new Error()
// transfer the buffer of 8 MiB of the result in valueOf
const found: string[][] = []
const check = (label: string, run: () => string) => {
  let got = ''
  try { got = run() } catch (e: any) { got = e.name }
  found.push([label, got])
}
Object.defineProperty(Uint32Array.prototype, 'constructor', { value: Int32Array, configurable: true })
check('map', () => {
  const b: any = new ArrayBuffer(8 << 20); const a: any = new Float64Array(b); a.fill(5)
  Object.defineProperty(Object.getPrototypeOf(Uint32Array), Symbol.species, { configurable: true, get() { return function () { return a } } })
  let calls = 0
  new Float32Array(4).map(() => ({ valueOf() { if (++calls === 2) b.transfer(); return 9 } }) as any)
  return calls + '/' + a.length
})

const expected: Record<string, string> = {"map": "4/0"}
const wrong = found.filter(([label, got]) => expected[label] !== got)
for (const [label, got] of wrong) console.log(label, 'got', got, 'expected', expected[label])
console.log(`${wrong.length} of ${found.length} wrong: ${wrong.map((w) => w[0]).join()}`)
