function double(x: number) { return x * 2 }
function scale(kind: string, a: Float64Array, b: Float64Array) {
  switch (kind) {
    case "once":
      const f = double
      b[0] = f(a[0])
      break
    default:
      for (let i = 0; i < 64; i++) b[i] = f(a[i]) // the declaration of `f` has not run
  }
  return b[63]
}
let shown = ""
try { shown = String(scale("all", new Float64Array(64).fill(3), new Float64Array(64))) } catch (error) { shown = (error as Error).name }
console.log(shown)
export {}
