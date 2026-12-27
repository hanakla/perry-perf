class M extends Map<any, any> {}
class S extends Set<any> { tag = 1; }
class N extends M { constructor(e: any) { super(e); } }
const f = (s: any): any[] => { const out: any[] = []; for (const e of s) out.push(e); return out; };
console.log("M", JSON.stringify(f(new M([[1, 2]]))));
console.log("S", JSON.stringify(f(new S([1, 2]))));
console.log("N", JSON.stringify(f(new N([[3, 4]]))));
console.log("anonymous", JSON.stringify(f(new (class extends Map {})([[5, 6]]))));
let gets = 0;
const counted = (source: any) => { const intrinsic = source[Symbol.iterator]; return Object.defineProperty(source, Symbol.iterator, { get: () => (gets++, intrinsic) }); };
for (const source of [counted(new M([[1, 2]])), counted(new S([1])), counted(new N([[3, 4]]))]) { const before = gets; const items = f(source); console.log("getter", JSON.stringify(items), gets - before); }
