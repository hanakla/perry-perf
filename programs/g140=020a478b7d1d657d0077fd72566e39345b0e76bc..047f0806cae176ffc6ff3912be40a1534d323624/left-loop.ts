const samples = new Float64Array(64).fill(3)
function* sums(kind: string) {
  let sum = 0
  switch (kind) {
    case "all":
      const WIDTH = 8
      yield WIDTH
      break
    default:
      yield 0
      for (let i = 0; i < WIDTH; i++) sum += samples[i] // the declaration of `WIDTH` has not run
      yield sum
  }
}
let shown = ""
try { shown = [...sums("other")].join(" ") } catch (error) { shown = (error as Error).name }
console.log(shown)
export {}
