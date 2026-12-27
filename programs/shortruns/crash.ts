const source: any = new Map();
source.first = { ok: true };
Object.defineProperty(source, "rows", { enumerable: true, get: () => Array.from({ length: 1000 }, (_, i) => ({ i })) });
source.last = "end";
let wrong = 0;
for (let i = 0; i < 2000; i++) {
  const copy: any = { ...source };
  if (!copy.first.ok || copy.rows.length !== 1000 || copy.last !== "end") wrong++;
}
console.log(wrong);
