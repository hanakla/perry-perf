const pick = (x: any): any => x;
const s = pick("late");
Object.defineProperty(String.prototype, "1", { value: () => "prototype", configurable: true, writable: true });
const one = pick("1");
const kind = (f: () => unknown): string => { try { return String(f()); } catch (e: any) { return e.name; } };
console.log(JSON.stringify([kind(() => s["1"]()), kind(() => s[one]()), kind(() => s[1]()), s["1"], s[one]]));
