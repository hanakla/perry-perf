const symbol: any = Symbol("y");
const out: string[] = [];
const note = (name: string, f: () => unknown): void => { try { out.push(name + "=" + String(f())); } catch (e) { out.push(name + "=" + (e as Error).name); } };
const anyReceivers: any[] = ["a"]; const typed: string[] = ["a"];
function dynamic(s: any, v: any): any { return s.concat(v); }
function declared(s: string, v: any): string { return s.concat(v); }
note("any", () => dynamic(anyReceivers[0], symbol)); note("string", () => declared(typed[0], symbol)); note("literal", () => "a".concat(symbol)); note("template", () => `a${symbol}`);
note("call", () => String.prototype.concat.call("a", symbol));
note("any toString", () => dynamic(anyReceivers[0], { toString: () => symbol })); note("string toString", () => declared(typed[0], { toString: () => symbol }));
console.log(out.join(" "));
