function local() {
  const a = new Float64Array(8192)
  const v: any = { valueOf() { (a.buffer as any).transfer(); return 1 } }
  a[5] = v
  console.log(a.length, a[5])
}
local()
