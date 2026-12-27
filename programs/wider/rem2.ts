const obj: any = { valueOf: () => 1, toString: () => "S" };
const join = (n: number): string => "x" + n;
console.log(join(obj)); // Node: x1, Perry: xS
try { join(Symbol("y") as any); } catch (e) { console.log((e as Error).name); }
const log: string[] = [];
const item: any = { toString: () => (log.push("convert"), "T") };
const next = (): string => (log.push("next"), "N");
const chain = (n: number): string => "a" + String(n) + next();
console.log(chain(item), log.join()); // Node: aTN convert,next, Perry: aTN next,convert
