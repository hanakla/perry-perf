// The same with the write guard off.
const constructors: any = globalThis
const [Doubles, Bytes] = ['Float' + '64Array', 'Uint' + '8ClampedArray'].map((name) => constructors[name])
const doubles = new Float64Array(4)
const clamped = new Uint8ClampedArray(4)
const shorts = new Int16Array(4)
Object.setPrototypeOf(Doubles, { [Symbol.species]: Float32Array })
Object.setPrototypeOf(Bytes, { [Symbol.species]: Int8Array })
Object.setPrototypeOf(Int16Array, { [Symbol.species]: Uint16Array })
const print = console.log
print([doubles, clamped, shorts].map((a: any) => a.subarray(0, 2).constructor.name).join(' '))
