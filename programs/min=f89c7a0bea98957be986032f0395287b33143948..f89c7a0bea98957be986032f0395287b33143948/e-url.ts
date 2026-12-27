const t = (f: () => any): string => { try { return String(f()); } catch (e) { return (e as Error).name; } };
const early = t(() => parse("http://a.b/c"));
const NativeURL = globalThis.URL;
function parse(s: string): string { return new NativeURL(s).pathname; }
console.log(early + " " + t(() => parse("http://a.b/c")));
