// Which read of a constant array before its declaration throws. The last line has every form.
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name.slice(0, 3); } };
function inCase(op: number): number { switch (op) { case 0: const SIZES = [10, 20, 30]; return SIZES[0]; default: return SIZES[1]; } }
function inClosure(): string { const first = () => SIZES[0]; const early = t(first); const SIZES = [10, 20, 30]; return early; }
function inHoisted(): string { const early = t(first); const SIZES = [10, 20, 30]; function first(): number { return SIZES[0]; } return early; }
const inModule = t(() => atModule());
const TABLE = [10, 20, 30];
function atModule(): number { return TABLE[0]; }
console.log(`case:${t(() => inCase(1))} closure:${inClosure()} hoisted:${inHoisted()} module:${inModule}`);
export {};
