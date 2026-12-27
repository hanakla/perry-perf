const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
const early = t(() => bigger(1, 2));
const max = Math.max;
function bigger(a: number, b: number): number { return max(a, b); }
console.log(early + " " + t(() => bigger(1, 2)));
