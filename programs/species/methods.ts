Object.defineProperty(Uint32Array.prototype, 'constructor', { value: Int32Array })
Object.defineProperty(Object.getPrototypeOf(Uint32Array), Symbol.species, { value: Uint16Array })
const results = [
  new Float32Array(4).subarray(0, 2), new Uint8Array(4).subarray(0, 2),
  new Float64Array(4).slice(0, 2), new Uint8ClampedArray(4).slice(0, 2),
  new Int16Array(4).map((v) => v), new Int8Array(4).filter(() => true),
]
console.log(results.map((r) => r.constructor.name).join(' '))
