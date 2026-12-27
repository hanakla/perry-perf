// The loop reads elements, and a function that it calls hands the buffer over.
const handOver = (array: Float64Array) => { (array.buffer as any).transfer() }
function local() {
  const a = new Float64Array(8192)
  let present = 0
  let lost = 0
  for (let i = 0; i < 8192; i++) {
    if (a[i] === undefined) lost++
    else present++
    if (i === 3) handOver(a)
  }
  return `${present} ${lost}`
}
function param(a: Float64Array, act: (array: Float64Array) => void) {
  let sum = 0
  let turns = 0
  for (let i = 0; i < a.length; i++) {
    sum += a[i]
    turns++
    if (i === 3) act(a)
  }
  return `${sum} ${turns}`
}
console.log(local(), param(new Float64Array(8192), handOver))
