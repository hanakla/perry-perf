// The loops of the review with other kinds, and a loop with a fixed count.
function fixed() {
  const a = new Float64Array(8192)
  const v: any = { valueOf() { if (a.length) (a.buffer as any).transfer(); return 1 } }
  let turns = 0
  for (let i = 0; i < 8192; i++) { a[i] = i === 3 ? v : 2; turns++ }
  return `${a.length} ${turns} ${a[2]}`
}
function live() {
  const a = new Int32Array(8192)
  const v: any = { valueOf() { (a.buffer as any).transfer(); return 1 } }
  let turns = 0
  for (let i = 0; i < a.length; i++) { a[i] = i === 3 ? v : 2; turns++ }
  return `${a.length} ${turns}`
}
console.log(fixed(), live())
