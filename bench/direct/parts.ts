// ns for the parts of a method call on a built-in value, one function per row.
const N = 200000;
const pick = (x: any): any => x;
function loop_only(): any { let t: any = 0; for (let i = 0; i < N; i++) { t = i; } return t; }
function typed_map_foreach_0(): any { const m = new Map<number, number>(), f = () => 1; for (let i = 0; i < N; i++) { m.forEach(f); } return m; }
function typed_map_keys(): any { const m = new Map<number, number>([[1, 1]]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.keys(); } return t; }
function typed_promise_then(): any { const p: Promise<number> = Promise.resolve(1), f = () => 1; let t: any = 0; for (let i = 0; i < N; i++) { t = p.then(f); } return t; }
function promise_then_none(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.then(); } return t; }
function promise_new(): any { const f = () => {}; let t: any = 0; for (let i = 0; i < N; i++) { t = new Promise(f); } return t; }
function promise_resolve(): any { let t: any = 0; for (let i = 0; i < N; i++) { t = Promise.resolve(i); } return t; }
function reads_constructor(): any { const p = pick(Promise.resolve(1)); let t: any = 0; for (let i = 0; i < N; i++) { t = p.constructor; } return t; }
function reads_species(): any { const c = pick(Promise); let t: any = 0; for (let i = 0; i < N; i++) { t = c[Symbol.species]; } return t; }
function literal_4(): any { const m = pick(new Map()); let t: any = 0; for (let i = 0; i < N; i++) { t = { a: m, b: i, c: 1, d: 0 }; } return t; }
function map_foreach_1(): any { const m = pick(new Map([[1, 1]])), f = () => 1; let t: any = 0; for (let i = 0; i < N; i++) { t = m.forEach(f); } return t; }
function map_values(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.values(); } return t; }
function set_values(): any { const m = pick(new Set([1])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.values(); } return t; }
function array_values(): any { const m = pick([1]); let t: any = 0; for (let i = 0; i < N; i++) { t = m.values(); } return t; }
function map_size(): any { const m = pick(new Map([[1, 1]])); let t: any = 0; for (let i = 0; i < N; i++) { t = m.size; } return t; }
function string_to_string(): any { const m = pick("abc"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.toString(); } return t; }
function string_slice_extra(): any { const m = pick("abcdef"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.slice(1, 3, 0); } return t; }
function string_trim_extra(): any { const m = pick(" abc "); let t: any = 0; for (let i = 0; i < N; i++) { t = m.trim(0); } return t; }
function string_to_locale_upper(): any { const m = pick("abc"); let t: any = 0; for (let i = 0; i < N; i++) { t = m.toLocaleUpperCase(); } return t; }
function number_value_of(): any { const m = pick(1.5); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function number_to_precision(): any { const m = pick(1.5); let t: any = 0; for (let i = 0; i < N; i++) { t = m.toPrecision(3); } return t; }
function boolean_to_string(): any { const m = pick(true); let t: any = 0; for (let i = 0; i < N; i++) { t = m.toString(); } return t; }
function boolean_value_of(): any { const m = pick(true); let t: any = 0; for (let i = 0; i < N; i++) { t = m.valueOf(); } return t; }
function date_get_full_year(): any { const m = pick(new Date(5)); let t: any = 0; for (let i = 0; i < N; i++) { t = m.getFullYear(); } return t; }
function noted_map_get(): any { const m = pick(new Map([[1, 1]])); m.note = 1; let t: any = 0; for (let i = 0; i < N; i++) { t = m.get(1); } return t; }
// Every prototype is read once first, as a program that names it does.
const born = [Map.prototype, Set.prototype, String.prototype, Number.prototype, Boolean.prototype, Date.prototype, Promise.prototype, Array.prototype].length;
const rows: [string, () => any][] = [["loop_only", loop_only], ["typed_map_foreach_0", typed_map_foreach_0], ["typed_map_keys", typed_map_keys], ["typed_promise_then", typed_promise_then], ["promise_then_none", promise_then_none], ["promise_new", promise_new], ["promise_resolve", promise_resolve], ["reads_constructor", reads_constructor], ["reads_species", reads_species], ["literal_4", literal_4], ["map_foreach_1", map_foreach_1], ["map_values", map_values], ["set_values", set_values], ["array_values", array_values], ["map_size", map_size], ["string_to_string", string_to_string], ["string_slice_extra", string_slice_extra], ["string_trim_extra", string_trim_extra], ["string_to_locale_upper", string_to_locale_upper], ["number_value_of", number_value_of], ["number_to_precision", number_to_precision], ["boolean_to_string", boolean_to_string], ["boolean_value_of", boolean_value_of], ["date_get_full_year", date_get_full_year], ["noted_map_get", noted_map_get]];
const best: Record<string, number> = {};
let sink: any = 0;
for (let r = 0; r < 7; r++) for (const [name, run] of rows) {
  const t = performance.now();
  sink = run();
  const d = (performance.now() - t) * 1e6 / N;
  if (!(best[name] <= d)) best[name] = d;
}
for (const name in best) console.log(name, best[name].toFixed(2));
if (sink === "x") console.log("sink", born);
