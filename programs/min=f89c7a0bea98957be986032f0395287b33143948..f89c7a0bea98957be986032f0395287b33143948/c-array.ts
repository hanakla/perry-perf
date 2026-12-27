function run(): string { const first = () => SIZES[0]; const early = t(first); const SIZES = [10, 20, 30]; return early + " " + t(first); }
const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
console.log(run());
