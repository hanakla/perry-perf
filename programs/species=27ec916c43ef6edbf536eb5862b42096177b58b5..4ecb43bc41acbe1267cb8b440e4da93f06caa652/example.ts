Object.defineProperty(Uint32Array.prototype, 'constructor', { value: Int32Array })
Object.defineProperty(Object.getPrototypeOf(Uint32Array), Symbol.species, { value: Uint16Array })

const samples = new Float32Array([1, 2, 3, 4])
console.log(samples.subarray(0, 2).constructor.name)
