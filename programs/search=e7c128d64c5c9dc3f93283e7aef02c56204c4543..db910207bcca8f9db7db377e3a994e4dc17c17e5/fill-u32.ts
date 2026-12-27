const buf = new ArrayBuffer(8192 * 4)
const view = new Uint32Array(buf)
NativeMemory.fillU32(view, { valueOf() { (buf as any).transfer(); return 7 } } as any)
console.log('survived', view.length, buf.byteLength)
