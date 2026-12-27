const item: any = { valueOf: () => "v", toString: () => "text", length: 3 };
function wide(list: (string | number | object)[], at: number): void { list[at] = item; }
function sum(list: number[]): any { let s: any = 0; for (let i = 0; i < list.length; i++) s = s + list[i]; return s; }
function double(list: number[]): string { let s = ""; for (let i = 0; i < list.length; i++) s += typeof (list[i] * 2) + list[i] * 2; return s; }
function join(list: string[]): string { let s = ""; for (let i = 0; i < list.length; i++) s += "[" + list[i] + "]" + list[i].length; return s; }
function numbers(write: boolean): string { const a: number[] = [1, 2, 3]; if (write) wide(a, 1); return sum(a) + " " + double(a); }
function texts(write: boolean): string { const a: string[] = ["a", "b"]; if (write) wide(a, 0); return join(a); }
for (let i = 0; i < 3; i++) console.log(numbers(false), numbers(true), texts(false), texts(true));
