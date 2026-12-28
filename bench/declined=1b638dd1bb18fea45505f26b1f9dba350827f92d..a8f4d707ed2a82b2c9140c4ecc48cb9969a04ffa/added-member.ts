// ns for one method call on a value whose type the compiler does not know, after the program added a member to the prototypes.
const N = 100000;
const pick = (x: any): any => x;
for (const proto of [Array.prototype, String.prototype, Map.prototype, Set.prototype, Number.prototype] as any[]) Object.defineProperty(proto, "extra", { value: () => 1, configurable: true, writable: true });
function loop_only(): any { let t: any = 0; for (let i = 0; i < N; i++) { t = i; } return t; }
function string_trim(): any { const m = pick(" abc "); let t: any = 0; for (let i = 0; i < N; i++) { t = m.trim(); } return t; }
function string_slice(): any { const m = pick("abcdef"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.slice(1, 3); } return t; }
function string_char_code_at(): any { const m = pick("abcdef"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.charCodeAt(i & 3); } return t; }
function string_value_of(): any { const m = pick("abc"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function array_foreach_0(): any { const m = pick([]), f = () => 1; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f); } return t; }
function array_foreach_4(): any { const m = pick([1, 2, 3, 4]); let s = 0; const f = (v: any) => { s += v; }; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f); } return t; }
function array_index_of(): any { const m = pick([1, 2, 3, 4]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.indexOf(4); } return t; }
function array_push_pop(): any { const m = pick([1]); let t: any = 0; for (let i = 0; i < N; i++) { m.push(i); t = m.pop(); } return t; }
function map_get(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.get(1); } return t; }
function map_has(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.has(1); } return t; }
function map_set(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.set(1, i); } return t; }
function map_foreach_0(): any { const m = pick(new Map()), f = () => 1; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f); } return t; }
function set_add(): any { const m = pick(new Set([1])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.add(1); } return t; }
function added_member(): any { const m = pick([]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.extra(); } return t; }
const rows: [string, () => any][] = [["loop_only", loop_only], ["string_trim", string_trim], ["string_slice", string_slice], ["string_char_code_at", string_char_code_at], ["string_value_of", string_value_of], ["array_foreach_0", array_foreach_0], ["array_foreach_4", array_foreach_4], ["array_index_of", array_index_of], ["array_push_pop", array_push_pop], ["map_get", map_get], ["map_has", map_has], ["map_set", map_set], ["map_foreach_0", map_foreach_0], ["set_add", set_add], ["added_member", added_member]];
const best: Record<string, number> = {};
let sink: any = 0;
for (let r = 0; r < 7; r++) for (const [name, run] of rows) {
  const t = performance.now();
  sink = run();
  const d = (performance.now() - t) * 1e6 / N;
  if (!(best[name] <= d)) best[name] = d;
}
for (const name in best) console.log(`added_${name}`, best[name].toFixed(2));
if (sink === "x") console.log("sink", 0);
