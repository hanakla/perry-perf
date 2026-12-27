function layout() {
  const width = () => SIZES[0] * 2
  let early = "no error"
  try { early = String(width()) } catch (error) { early = (error as Error).name }
  const SIZES = [10, 20, 30]
  return early + ", then " + width()
}
console.log(layout())
