// The conversion of the value moves the bytes to another buffer, or shrinks the
// buffer. Nothing may be written there: the last line says what was found.
const source = new ArrayBuffer(8192 * 4)
const view = new Uint32Array(source)
let moved: any
NativeMemory.fillU32(view, { valueOf() { moved = (source as any).transfer(); return 7 } } as any)
const sevens = new Uint32Array(moved).filter((word) => word === 7).length
console.log('view', view.length, 'moved', moved.byteLength / 4, 'written into the moved buffer', sevens)
