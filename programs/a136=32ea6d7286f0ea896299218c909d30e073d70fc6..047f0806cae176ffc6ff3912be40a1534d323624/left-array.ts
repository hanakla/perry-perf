function* widths(kind: string) {
  switch (kind) {
    case "all":
      const SIZES = [10, 20, 30]
      yield SIZES[0]
      break
    default:
      yield 0
      yield SIZES[1] // the declaration of `SIZES` has not run
  }
}
let shown = ""
try { shown = [...widths("other")].join(" ") } catch (error) { shown = (error as Error).name }
console.log(shown)
export {}
