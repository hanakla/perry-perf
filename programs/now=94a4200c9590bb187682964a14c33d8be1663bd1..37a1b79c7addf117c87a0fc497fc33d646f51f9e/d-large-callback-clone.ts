// clone a buffer of 8 MiB in the callback
const found: string[][] = []
const check = (label: string, run: () => string) => {
  let got = ''
  try { got = run() } catch (e: any) { got = e.name }
  found.push([label, got])
}
check('forEach', () => {
  const b: any = new ArrayBuffer(8 << 20); const a: any = new Float64Array(b); a.fill(5)
  const log: string[] = []
  try { a.forEach((v: any) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); if (log.length === 3) throw new Error('stop') }) } catch (e: any) { log.push(e.message) }
  return log.join()
})

const expected: Record<string, string> = {"forEach": "5,undefined,undefined,stop"}
const wrong = found.filter(([label, got]) => expected[label] !== got)
for (const [label, got] of wrong) console.log(label, 'got', got, 'expected', expected[label])
console.log(`${wrong.length} of ${found.length} wrong: ${wrong.map((w) => w[0]).join()}`)
