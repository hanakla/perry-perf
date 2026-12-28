function add(a: number, b: number) { return a + b }
function* totals(kind: string) {
  switch (kind) {
    case "sum":
      const f = add
      yield f(1, 2)
      break
    default:
      yield "start"
      yield f(3, 4) // the declaration of `f` has not run
  }
}
let shown = ""
try { shown = [...totals("other")].join(" ") } catch (error) { shown = (error as Error).name }
console.log(shown)
export {}
