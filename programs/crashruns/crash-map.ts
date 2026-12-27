const rows = (): number[][] => { const all: number[][] = []; for (let i = 0; i < 1000; i++) all.push([i]); return all; };
let wrong = 0;
for (let i = 0; i < 2000; i++) {
  const cache: any = new Map();
  Object.defineProperty(cache, "rows", { enumerable: true, get: rows });
  cache.label = "L" + i;
  const copy: any = Object.assign({}, cache);
  if (copy.label !== "L" + i) wrong++;
}
console.log(wrong);
