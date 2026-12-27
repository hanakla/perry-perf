const items: { id: number; name: string }[] = [];
for (let i = 0; i < 5000; i++) items.push({ id: i, name: "n" + i });
const parsed = JSON.parse(JSON.stringify(items)) as { id: number; name: string }[];
function sumIds(a: { id: number; name: string }[]): number { let s = 0; for (let i = 0; i < a.length; i++) s += a[i].id + a[i].name.length; return s; }
function rename(a: { id: number; name: string }[]): void { for (let i = 0; i < a.length; i++) a[i] = { id: a[i].id + 1, name: "m" }; }
console.log(sumIds(parsed));
const numbers = JSON.parse("[" + Array.from({ length: 5000 }, (_, i) => i).join(",") + "]") as number[];
function sumNumbers(a: number[]): number { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; }
console.log(sumNumbers(numbers));
rename(parsed);
console.log(sumIds(parsed), parsed.length);
