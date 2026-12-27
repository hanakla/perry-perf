// The conversion of byteLength shrinks or detaches the buffer.
const run = (lose: (buffer: any) => void, view: (buffer: any, operand: any) => DataView) => {
  const buffer = new (ArrayBuffer as any)(64, { maxByteLength: 64 })
  try {
    return `no throw ${view(buffer, { valueOf() { lose(buffer); return 32 } }).byteLength}`
  } catch (e) {
    return (e as Error).name
  }
}
const shrink = (buffer: any) => buffer.resize(8)
const detach = (buffer: any) => buffer.transfer()
const length = (buffer: any, operand: any) => new DataView(buffer, 0, operand)
const offset = (buffer: any, operand: any) => new DataView(buffer, operand)
console.log(run(shrink, length), '|', run(detach, length), '|', run(shrink, offset), '|', run(detach, offset))
