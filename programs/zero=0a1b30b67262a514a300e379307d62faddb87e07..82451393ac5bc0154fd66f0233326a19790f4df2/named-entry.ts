function f(m: any) {
  const out: any[] = [];
  for (const e of m) {
    const [k, v] = e;
    out.push(e, k, v);
  }
  return out;
}
console.log(JSON.stringify(f(new Map([["a", 1]]))));
