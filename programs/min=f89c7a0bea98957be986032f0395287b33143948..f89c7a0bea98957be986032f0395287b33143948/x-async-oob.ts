async function f(): Promise<any> { await 0; const a = [10, 20, 30]; return a[5]; }
const r = await f();
console.log(String(r));
