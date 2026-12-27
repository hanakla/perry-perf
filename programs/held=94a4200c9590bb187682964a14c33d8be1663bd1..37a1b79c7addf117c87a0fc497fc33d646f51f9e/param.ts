function param(b: Buffer, v: any) {
  let turns = 0
  for (let i = 0; i < b.length; i++) { b[i] = v; turns++ }
  return `${b.length} ${turns}`
}
const first = param(Buffer.alloc(8192), 3)
const b = Buffer.alloc(8192)
const second = param(b, { valueOf() { if (b.length) (b.buffer as any).transfer(); return 1 } })
console.log(first, second)
