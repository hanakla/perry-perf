const read = (o: any): string => [o.name, o.type, o.closed, o.label].map(String).join(" ");
const pick = (o: any): string => { const { name, type, closed = "d", ...rest } = o; return [name, type, closed, JSON.stringify(rest)].map(String).join(" "); };
const value: any = Object.defineProperty({ type: 2 }, "name", { get() { return "got " + this.type; }, enumerable: true });
let after = "threw";
const before = read(value) + "|" + pick(value);
try { value.name = "stored"; after = read(value) + "|" + Object.keys(value).join(); } catch (e) { after = "threw " + (e instanceof TypeError); }
console.log(before + "|" + after);
