const source = new ArrayBuffer(8192 * 4)
const view = new Uint32Array(source)
let moved: ArrayBuffer
NativeMemory.fillU32(view, { valueOf() { moved = source.transfer(); return 7 } } as any)
console.log(new Uint32Array(moved!).filter((word) => word === 7).length)
