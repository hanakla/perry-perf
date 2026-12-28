// Machine code of one concatenation for each way to write it.
const a = ["abcdefg", "bcdefgh", "cdefghi"], b = ["1234567", "2345678", "3456789"], n = [1, 22, 333];
function declared(i: number): string { return a[i] + b[i]; }
function template(i: number): string { return `${a[i]}${b[i]}`; }
function withLiteral(i: number): string { return a[i] + ","; }
function parameters(x: string, y: string): string { return x + y; }
function letterNumber(i: number): string { return "k" + n[i]; }
function threeParts(i: number, j: number): string { return `${i},${j}`; }
for (let i = 0; i < 3; i++) console.log(declared(i), template(i), withLiteral(i), parameters(a[i], b[2 - i]), letterNumber(i), threeParts(i, n[i]));
