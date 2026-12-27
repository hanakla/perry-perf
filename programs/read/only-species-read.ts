if (Float32Array.prototype.constructor !== Float32Array) throw new Error()
Object.defineProperty(Object.getPrototypeOf(Uint32Array), Symbol.species, { value: Uint16Array })
console.log(new Float32Array(4).subarray(0, 2).constructor.name)
