// The forms whose lowering looks at what a call returns, with every alias declared first.
const keys = Object.keys;
const values = Object.values;
const entries = Object.entries;
const assign = Object.assign;
const freeze = Object.freeze;
const create = Object.create;
const fromEntries = Object.fromEntries;
const names = Object.getOwnPropertyNames;
const proto = Object.getPrototypeOf;
const define = Object.defineProperty;
const has = Object.hasOwn;
const same = Object.is;
const isArray = Array.isArray;
const json = Response.json;
const redirect = Response.redirect;

type Bag = Record<string, number>;
function kLength(o: Bag) { return keys(o).length; }
function kIndex(o: Bag, i: number) { return keys(o)[i]; }
function kFirst(o: Bag) { return keys(o)[0]; }
function kAt(o: Bag) { return keys(o).at(-1); }
function kMap(o: Bag) { return keys(o).map((k) => k + o[k]); }
function kFilter(o: Bag) { return keys(o).filter((k) => o[k] > 1); }
function kForEach(o: Bag) { let n = 0; keys(o).forEach((k) => { n += o[k]; }); return n; }
function kReduce(o: Bag) { return keys(o).reduce((n, k) => n + o[k], 0); }
function kSome(o: Bag) { return keys(o).some((k) => o[k] === 2) && keys(o).every((k) => k !== "z"); }
function kFind(o: Bag) { return keys(o).find((k) => o[k] === 2) + keys(o).findIndex((k) => o[k] === 2); }
function kSort(o: Bag) { return keys(o).sort().reverse(); }
function kSortBy(o: Bag) { return keys(o).sort((a, b) => o[b] - o[a]); }
function kConcat(o: Bag) { return keys(o).concat(["z"], keys(o)); }
function kSlice(o: Bag) { return keys(o).slice(1); }
function kJoin(o: Bag) { return keys(o).join("-"); }
function kIndexOf(o: Bag) { return keys(o).indexOf("b"); }
function kIncludes(o: Bag) { return keys(o).includes("b"); }
function kPush(o: Bag) { const list = keys(o); list.push("p"); return list; }
function kPop(o: Bag) { return keys(o).pop(); }
function kString(o: Bag) { return `${keys(o)}` + keys(o).toString() + String(keys(o)); }
function kForOf(o: Bag) { let s = ""; for (const k of keys(o)) s += k; return s; }
function kForIndex(o: Bag) { const list = keys(o); let s = ""; for (let i = 0; i < list.length; i++) s += list[i]; return s; }
function kForHead(o: Bag) { let s = ""; for (let i = 0, n = keys(o).length; i < n; i++) s += i; return s; }
function kForIn(o: Bag) { let s = ""; for (const k in keys(o)) s += k; return s; }
function kSpread(o: Bag) { return [...keys(o), "s"]; }
function kSpreadCall(o: Bag) { return Math.max(...values(o)); }
function kPattern(o: Bag) { const [a, ...rest] = keys(o); return a + rest.length; }
function kPatternAssign(o: Bag) { let a = ""; let b = ""; [a, b] = keys(o); return b + a; }
function kFrom(o: Bag) { return Array.from(keys(o), (k) => k + "!"); }
function kSet(o: Bag) { return new Set(keys(o)).size + new Map(entries(o)).size; }
function kOptional(o: Bag) { return keys(o)?.length ?? 0; }
function kTruthy(o: Bag) { return keys(o) ? 1 : 2; }
function kEmpty(o: Bag) { if (keys(o).length === 0) return "none"; return !keys(o).length; }
function kSwitch(o: Bag) { switch (keys(o).length) { case 2: return "two"; default: return "more"; } }
function kArgument(o: Bag) { return JSON.stringify(keys(o)) + JSON.stringify([values(o), entries(o)]); }
function kLiteral(o: Bag) { return { list: keys(o), n: values(o).length }; }
function kTypeof(o: Bag) { return typeof keys(o) + (keys(o) instanceof Array); }
function* kYield(o: Bag) { yield* keys(o); yield keys(o).length; }
async function kAsync(o: Bag) { const list = await keys(o); return list.length + (await Promise.all(keys(o).map(async (k) => o[k]))).length; }
const kArrow = (o: Bag) => keys(o);
class Reader { list: string[]; constructor(o: Bag) { this.list = keys(o); } count = (o: Bag) => keys(o).length; get size() { return keys(this).length; } static of(o: Bag) { return keys(o).map((k) => k.toUpperCase()); } }
function vSum(o: Bag) { let n = 0; for (const v of values(o)) n += v; return n; }
function vMath(o: Bag) { return values(o)[0] + values(o)[1] * 2; }
function vMap(o: Bag) { return values(o).map((v) => v * 2).filter((v) => v > 2).join(); }
function eForOf(o: Bag) { let s = ""; for (const [k, v] of entries(o)) s += k + v; return s; }
function eMap(o: Bag) { return entries(o).map(([k, v]) => k + "=" + v).join("&"); }
function eSort(o: Bag) { return entries(o).sort((a, b) => b[1] - a[1])[0][0]; }
function eBack(o: Bag) { return fromEntries(entries(o).map(([k, v]) => [k, v + 1])); }
function aFresh(o: Bag) { const x = assign({}, o, { q: 9 }); return x.q + keys(x).length; }
function aMember(o: Bag) { return assign({ z: 0 }, o).z; }
function aReassign(o: Bag) { let x: any = [1]; x = assign({ length: 5 }, o); return x.length; }
function aReassignTyped(o: Bag) { let x: any[] = [1]; x = assign({ length: 5 }, o) as any; return x.length; }
function aField(o: Bag) { const h: { items: any } = { items: [] }; h.items = assign({}, o); return h.items.a; }
function aNumber(o: Bag) { let x: any = 1; x = assign({}, o); return x.b; }
function fRead(o: Bag) { const f = freeze({ w: 1, h: 2 }); return f.w + f.h + keys(freeze({ ...o })).length; }
function fList() { const f = freeze([3, 4]); return f[0] + f.length; }
function cRead() { const c = create({ n: 4 }); c.m = 1; return c.n + c.m + keys(create(null)).length; }
function nRead(o: Bag) { return names(o).length + names(o).join(); }
function pRead(o: Bag) { return proto(o) === Object.prototype; }
function dRead() { const o: any = {}; define(o, "k", { value: 3, enumerable: true }); return define(o, "j", { value: 4 }).j + o.k; }
function hRead(o: Bag) { if (has(o, "a") && !has(o, "q")) return 1; return has(o, "b") ? 2 : 3; }
function sRead(a: unknown, b: unknown) { return same(a, b) || !same(b, a); }
function iNarrow(v: unknown) { if (isArray(v)) return v.length; return -1; }
function iNarrowNot(v: number[] | string) { if (!isArray(v)) return v.toUpperCase(); return v.map((n) => n + 1).join(); }
function iAnd(v: any) { return isArray(v) && v.length > 1 && v[0]; }
function iTernary(v: any) { return isArray(v) ? v.slice(1).length : 0; }
function iFlag(v: any) { const list = isArray(v); let n = 0; while (list && n < v.length) n++; return n; }
function iCompare(v: any) { return isArray(v) === true ? "array" : "other"; }
function iFilter(v: unknown[]) { return v.filter((x) => isArray(x)).length + v.filter(isArray).length; }
function rStatus(v: unknown) { return json(v).status; }
function rLocal(v: unknown) { const r = json(v, { status: 201 }); return r.status + String(r.ok) + r.headers.get("content-type"); }
async function rBody(v: unknown) { const r = json(v); const body = await r.json(); return JSON.stringify(body) + (await json(v).text()); }
function rTo() { const r = redirect("http://a.b/", 302); return r.status + r.headers.get("location")!; }

const o: Bag = { a: 1, b: 2 };
const show = (...list: unknown[]) => console.log(...list);
for (const f of [kLength, kFirst, kAt, kMap, kFilter, kForEach, kReduce, kSome, kFind, kSort, kSortBy, kConcat, kSlice, kJoin, kIndexOf, kIncludes, kPush, kPop, kString, kForOf, kForIndex, kForHead, kForIn, kSpread, kSpreadCall, kPattern, kPatternAssign, kFrom, kSet, kOptional, kTruthy, kEmpty, kSwitch, kArgument, kLiteral, kTypeof, kArrow, vSum, vMath, vMap, eForOf, eMap, eSort, eBack, aFresh, aMember, aReassign, aReassignTyped, aField, aNumber, fRead, nRead, pRead, hRead])
  show(f.name, f(o));
show(kIndex(o, 1), [...kYield(o)], new Reader(o).list, new Reader(o).count(o), new Reader(o).size, Reader.of(o));
show(fList(), cRead(), dRead(), sRead(NaN, NaN), iNarrow([1, 2]), iNarrow("x"), iNarrowNot([1]), iNarrowNot("up"));
for (const v of [[1, 2], "ab"]) show(iAnd(v), iTernary(v), iFlag(v), iCompare(v));
show(iFilter([[1], 2, [3]]), rStatus({ a: 1 }), rLocal([1]), rTo());
show(await kAsync(o), await rBody({ a: 1 }));
