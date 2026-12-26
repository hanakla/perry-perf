// Names of Buffer.prototype on a Uint8Array: the last line has one letter for
// each, T for a TypeError and the result otherwise.
const names = ['copy', 'write', 'equals', 'readUInt8', 'writeUInt8', 'compare', 'swap16', 'toJSON', 'hexSlice', 'utf8Write', 'inspect', 'asciiSlice']
const out = names.map((name) => { try { return String((new Uint8Array([1, 2]) as any)[name](new Uint8Array(2), 0)).slice(0, 6) } catch (e: any) { return e.name[0] } })
console.log(out.join())
