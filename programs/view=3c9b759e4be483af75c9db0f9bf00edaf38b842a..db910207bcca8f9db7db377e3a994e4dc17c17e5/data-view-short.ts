const buffer = new ArrayBuffer(64, { maxByteLength: 64 })
const view = new DataView(buffer, 0, { valueOf() { buffer.resize(8); return 32 } } as any)
console.log('no error')
