const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
function f(a: any = (() => b + 1)(), b: any = 3): any { return a; }
console.log(t(() => (f as any)()) + " " + t(() => (f as any)(1)));
