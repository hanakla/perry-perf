function f(): number {
  const a = new Array(2_000_000);
  let s = 0;
  for (let i = 0; i < a.length; i++) { if (a[i] !== undefined) s++; }
  return s;
}
console.log(f());
function g(): number {
  const a: any[] = new Array(2_000_000);
  a[1_999_999] = 1;
  let s = 0;
  for (let i = 0; i < a.length; i++) { if (a[i] !== undefined) s++; }
  return s;
}
console.log(g());
