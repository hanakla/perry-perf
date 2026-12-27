// sort: program code hands the buffer over in the middle of the method.
const found: string[][] = []
for (const Kind of [Float64Array, Uint8Array, BigInt64Array] as any[]) {
  const one: any = Kind === BigInt64Array ? 1n : 1
  const a: any = new Kind(8192)
  for (let i = 0; i < 8192; i++) a[i] = one
  const lose = () => { if (a.length) a.buffer.transfer() }
  const operand = (answer: any): any => ({ valueOf() { lose(); return answer } })
  let got: string
  try {
    const r: any = a.sort((x: any, y: any) => { lose(); return x < y ? 1 : -1 })
    got = ArrayBuffer.isView(r) ? `view ${(r as any).length} ${(r as any)[0]} ${(r as any)[7999]}` : typeof r === 'string' ? `string ${r.length}` : typeof r === 'object' ? 'object' : String(r)
  } catch (e: any) {
    got = e.name
  }
  found.push([Kind.name, `${got} ${a.length}`])
}
const expected: Record<string, string> = {"Float64Array": "view 0 undefined undefined 0", "Uint8Array": "view 0 undefined undefined 0", "BigInt64Array": "view 0 undefined undefined 0"}
const wrong = found.filter(([name, got]) => expected[name] !== got)
console.log(`${wrong.length} of ${found.length} wrong: ${wrong.map(([name, got]) => `${name} ${got}`).join(', ')}`)
