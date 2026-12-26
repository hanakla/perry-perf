// A builtin method replaced with another builtin: the last line shows which one ran.
const p: any = Object.getPrototypeOf(Float32Array.prototype)
const a = new Float32Array([3, 1, 3]), b: any = new Float32Array([3, 1, 3])
p.indexOf = p.lastIndexOf
console.log(a.indexOf(3), b.indexOf(3), ((x: any) => x.indexOf(3))(b))
