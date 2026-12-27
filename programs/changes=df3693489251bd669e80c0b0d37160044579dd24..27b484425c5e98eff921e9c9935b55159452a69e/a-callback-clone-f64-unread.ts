// clone the buffer of a Float64Array in the callback; the kind is unread
const found: string[][] = []
const check = (label: string, run: () => string) => {
  let got = ''
  try { got = run() } catch (e: any) { got = e.name }
  found.push([label, got])
}
check('map', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v === undefined ? 0 : v }
  const r: any = a.map((v: any, i: number) => seen(v, i))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('filter', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.filter((v: any, i: number) => (seen(v, i), true))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('every', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.every((v: any, i: number) => (seen(v, i), true))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('some', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.some((v: any, i: number) => (seen(v, i), false))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('forEach', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.forEach((v: any, i: number) => { seen(v, i) })
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('find', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.find((v: any, i: number) => (seen(v, i), false))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('findIndex', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.findIndex((v: any, i: number) => (seen(v, i), false))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('findLast', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.findLast((v: any, i: number) => (seen(v, i), false))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('findLastIndex', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const seen = (v: any, i: number) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return v }
  const r: any = a.findLastIndex((v: any, i: number) => (seen(v, i), false))
  return log.join() + '/' + (r && r.join ? r.join() : String(r))
})
check('reduce', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const r = a.reduce((n: number, v: any) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return n + 1 }, 0)
  return log.join() + '/' + r
})
check('reduceRight', () => {
  const b: any = new ArrayBuffer(32, { maxByteLength: 64 }); const a: any = new Float64Array(b); a[0] = 1; a[1] = 2; a[2] = 3; a[3] = 4;
  const log: string[] = []
  const r = a.reduceRight((n: number, v: any) => { log.push(String(v)); if (log.length === 1) structuredClone(b, { transfer: [b] }); return n + 1 }, 0)
  return log.join() + '/' + r
})

const expected: Record<string, string> = {"map": "1,undefined,undefined,undefined/1,0,0,0", "filter": "1,undefined,undefined,undefined/1,NaN,NaN,NaN", "every": "1,undefined,undefined,undefined/true", "some": "1,undefined,undefined,undefined/false", "forEach": "1,undefined,undefined,undefined/undefined", "find": "1,undefined,undefined,undefined/undefined", "findIndex": "1,undefined,undefined,undefined/-1", "findLast": "4,undefined,undefined,undefined/undefined", "findLastIndex": "4,undefined,undefined,undefined/-1", "reduce": "1,undefined,undefined,undefined/4", "reduceRight": "4,undefined,undefined,undefined/4"}
const wrong = found.filter(([label, got]) => expected[label] !== got)
for (const [label, got] of wrong) console.log(label, 'got', got, 'expected', expected[label])
console.log(`${wrong.length} of ${found.length} wrong: ${wrong.map((w) => w[0]).join()}`)
