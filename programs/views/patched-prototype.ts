// What a loop does after the program replaces the builtin method itself. One line, so that every answer is in it.
const out: string[] = [];
const m: Map<string, number> = new Map([["a", 1]]);
function loop(c: Map<string, number>): string { const got: unknown[] = []; for (const v of c.values()) got.push(v); return got.join("+"); }
const builtin = Map.prototype.values;
const proto: any = Map.prototype;
try { proto.values = function () { return ["patched"]; }; out.push("assign ok"); } catch (e) { out.push("assign " + (e as Error).name); }
out.push("loop " + loop(m), "call " + [...(m as any).values()].join("+"));
try { Object.defineProperty(Map.prototype, "values", { value: () => ["defined"], configurable: true, writable: true }); out.push("define ok"); } catch (e) { out.push("define " + (e as Error).name); }
out.push("loop " + loop(m), "call " + [...(m as any).values()].join("+"));
try { proto.values = builtin; } catch {}
console.log(out.join(" | "));
