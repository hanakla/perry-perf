function f(a?: any, b?: any) {}
function count(x: any) {
  let i = 0;
  try { (f as any)(...x, i++); } catch {}
  return i;
}
console.log(count(5));
