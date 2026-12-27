// ns for one method call. The rows are the same in lookup-born.ts and lookup-unborn.ts; only the first file reads the built-in prototypes before the rows run.
const N = 400000;
const pick = (x: any): any => x;
const touched: any[] = [Object.prototype, Array.prototype, Map.prototype, Set.prototype, Function.prototype, String.prototype, Promise.prototype, Date.prototype, RegExp.prototype, Uint8Array.prototype, Float64Array.prototype];
class Point { x = 1; y = 2; }
function loop_only(): any {  let t: any = 0; for (let i = 0; i < N; i++) { t = i; } return t; }
function object_own(): any { const m = pick({ a: 1, run(x: any) { return x; } }); let t: any = 0; for (let i = 0; i < N; i++) { t = m.run(i); } return t; }
function object_inherited(): any { const m = pick(Object.create({ run(x: any) { return x; } })); let t: any = 0; for (let i = 0; i < N; i++) { t = m.run(i); } return t; }
function object_value_of(): any { const m = pick({ a: 1 }); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function object_to_string(): any { const m = pick({ a: 1 }); let t: any = 0; for (let i = 0; i < N; i++) { t = m.toString(); } return t; }
function object_has_own(): any { const m = pick({ a: 1 }); let t: any = 0; for (let i = 0; i < N; i++) { t = m.hasOwnProperty("a"); } return t; }
function instance_value_of(): any { const m = pick(new Point()); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function null_proto_value_of(): any { const m = pick(Object.create(null)); m.valueOf = pick({}).valueOf; let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function function_to_string(): any { const m = pick((x: any) => x); let t: any = 0; for (let i = 0; i < N; i++) { t = m.toString(); } return t; }
function function_value_of(): any { const m = pick((x: any) => x); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function array_foreach_this_0(): any { const m = pick([]), f = () => 1, o = {}; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f, o); } return t; }
function array_foreach_0(): any { const m = pick([]), f = () => 1; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f); } return t; }
function array_index_of_4(): any { const m = pick([1, 2, 3, 4]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.indexOf(4); } return t; }
function array_index_of_4_extra(): any { const m = pick([1, 2, 3, 4]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.indexOf(4, 0, 0); } return t; }
function array_value_of(): any { const m = pick([]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function map_foreach_0(): any { const m = pick(new Map()), f = () => 1; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f); } return t; }
function map_foreach_this_0(): any { const m = pick(new Map()), f = () => 1, o = {}; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f, o); } return t; }
function map_value_of(): any { const m = pick(new Map()); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function map_get(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.get(1); } return t; }
function map_get_extra(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.get(1, 0); } return t; }
function map_keys(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.keys(); } return t; }
function set_foreach_0(): any { const m = pick(new Set()), f = () => 1; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f); } return t; }
function typed_array_index_of(): any { const m = pick(new Float64Array([1, 2, 3, 4])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.indexOf(4); } return t; }
function string_value_of(): any { const m = pick("abc"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function string_char_code_at(): any { const m = pick("abc"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.charCodeAt(1); } return t; }
function date_get_time(): any { const m = pick(new Date(5)); let t: any = 0; for (let i = 0; i < N; i++) { t = m.getTime(); } return t; }
function map_iterator_next(): any { const m = pick(new Map([[1, 1]]).keys()); m.next(); m.next(); let t: any = 0; for (let i = 0; i < N; i++) { t = m.next(); } return t; }
function foreach_call_map_0(): any { const m = pick(new Map()), f = () => 1, g = pick(m.forEach); let t: any = 0; for (let i = 0; i < N; i++) { t = g.call(m, f); } return t; }
function get_call_map(): any { const m = pick(new Map([[1, 1]])), g = pick(m.get); let t: any = 0; for (let i = 0; i < N; i++) { t = g.call(m, 1); } return t; }
function reads_map_foreach(): any { const m = pick(new Map()); let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach; } return t; }
function reads_array_foreach(): any { const m = pick([]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach; } return t; }
function reads_inherited(): any { const m = pick(Object.create({ run(x: any) { return x; } })); let t: any = 0; for (let i = 0; i < N; i++) { t = m.run; } return t; }
const rows: [string, () => any][] = [["loop_only", loop_only], ["object_own", object_own], ["object_inherited", object_inherited], ["object_value_of", object_value_of], ["object_to_string", object_to_string], ["object_has_own", object_has_own], ["instance_value_of", instance_value_of], ["null_proto_value_of", null_proto_value_of], ["function_to_string", function_to_string], ["function_value_of", function_value_of], ["array_foreach_this_0", array_foreach_this_0], ["array_foreach_0", array_foreach_0], ["array_index_of_4", array_index_of_4], ["array_index_of_4_extra", array_index_of_4_extra], ["array_value_of", array_value_of], ["map_foreach_0", map_foreach_0], ["map_foreach_this_0", map_foreach_this_0], ["map_value_of", map_value_of], ["map_get", map_get], ["map_get_extra", map_get_extra], ["map_keys", map_keys], ["set_foreach_0", set_foreach_0], ["typed_array_index_of", typed_array_index_of], ["string_value_of", string_value_of], ["string_char_code_at", string_char_code_at], ["date_get_time", date_get_time], ["map_iterator_next", map_iterator_next], ["foreach_call_map_0", foreach_call_map_0], ["get_call_map", get_call_map], ["reads_map_foreach", reads_map_foreach], ["reads_array_foreach", reads_array_foreach], ["reads_inherited", reads_inherited]];
const best: Record<string, number> = {};
let sink: any = 0;
for (let r = 0; r < 7; r++) for (const [name, run] of rows) {
  const t = performance.now();
  sink = run();
  const d = (performance.now() - t) * 1e6 / N;
  if (!(best[name] <= d)) best[name] = d;
}
for (const name in best) console.log(name, best[name].toFixed(2));
if (sink === "x") console.log("sink", touched.length);
