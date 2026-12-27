class MyArr<T> extends Array<T> {}
const a: number[] = new MyArr<number>();
a.push(1);
a.push(2);
console.log(a.length, a[0]);
function sum(xs: number[]): number { let s = 0; for (let i = 0; i < xs.length; i++) s += xs[i]; return s; }
function fill(xs: number[]): void { for (let i = 0; i < xs.length; i++) xs[i] = i + 10; }
function names(xs: any[]): string { let s = ""; for (let i = 0; i < xs.length; i++) s += typeof xs[i] + ","; return s; }
console.log(sum(a), names(a));
fill(a);
console.log(a.join(","), a.length, a instanceof MyArr);
