function loop() {
  const a = new Uint8Array(8192)
  const v: any = { valueOf() { (a.buffer as any).transfer(); return 1 } }
  let turns = 0
  for (let i = 0; i < a.length; i++) { a[i] = i === 3 ? v : 2; turns++ }
  console.log(a.length, turns)
}
loop()
