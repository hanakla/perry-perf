class M extends Map<any, any> {}
class S extends Set<any> { tag = 1; }
class N extends M { constructor(e: any) { super(e); } }
const f = (s: any): any[] => { const out: any[] = []; for (const e of s) out.push(e); return out; };
console.log("M", JSON.stringify(f(new M([[1, 2]]))));
console.log("S", JSON.stringify(f(new S([1, 2]))));
console.log("N", JSON.stringify(f(new N([[3, 4]]))));
console.log("anonymous", JSON.stringify(f(new (class extends Map {})([[5, 6]]))));
