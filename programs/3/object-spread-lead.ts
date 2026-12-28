const layouts = (n: number, w: number) => Array.from({ length: n }, (_, i) => { const o: any = {}; for (let j = 0; j < w; j++) o["f" + i + "_" + j] = j; return o; });
const lead = (S: any[], n: number) => { let r: any, m = S.length; for (let i = 0; i < n; i++) r = { ...S[i % m], z: i, y: 1 }; return r; };
const assign = (S: any[], n: number) => { let r: any; for (let i = 0; i < n; i++) r = Object.assign({ q: i }, S[0]); return r; };
const one = layouts(1, 4), eight = layouts(8, 4);
console.log(JSON.stringify(lead(one, 100)), JSON.stringify(lead(eight, 100)), JSON.stringify(assign(one, 100)));
console.log(Object.keys(one[0]).join());
