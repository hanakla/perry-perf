// The `prototype` getter of NewTarget runs between the two checks.
const out: string[] = []
for (const lose of [(b: any) => b.resize(8), (b: any) => b.transfer()]) {
  const buffer = new (ArrayBuffer as any)(64, { maxByteLength: 64 })
  const target = new Proxy(function () {}, { get(t: any, key) { if (key === 'prototype') lose(buffer); return t[key] } })
  try { Reflect.construct(DataView, [buffer, 0, 32], target); out.push('made') } catch (e: any) { out.push(e.name) }
}
console.log(out.join())
