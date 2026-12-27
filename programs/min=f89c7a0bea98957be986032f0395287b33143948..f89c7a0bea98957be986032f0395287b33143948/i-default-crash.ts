const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function sum(a: any = (() => { let s = 0; for (let i = 0; i < list.length; i++) s += list[i]; return s; })(), list: any = [1, 2, 3]): any { return a; }
console.log(t(() => (sum as any)()) + " " + t(() => (sum as any)(1)));
