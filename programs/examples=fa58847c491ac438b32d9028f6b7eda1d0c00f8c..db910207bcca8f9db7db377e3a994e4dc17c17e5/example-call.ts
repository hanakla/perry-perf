function formatPrice(amount: number) { return `$${amount.toFixed(2)}` }
function label(kind: string, amount: number) {
  switch (kind) {
    case "price":
      const format = formatPrice
      return format(amount)
    default:
      return "other: " + format(amount) // `format` is in scope, its declaration has not run
  }
}
let shown = ""
try { shown = label("tax", 5) } catch (error) { shown = (error as Error).name }
console.log(shown)
