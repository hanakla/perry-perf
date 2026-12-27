// Forms of ordinary code. `tail[i]` is read behind each operand, so that the operand needs an answer.
const N = Number("6");
const tail: string[] = [];
for (let i = 0; i < N; i++) tail.push(";" + i);
interface Row { id: number; name: string; ok: boolean; note?: string }
const text = JSON.stringify(Array.from({ length: N }, (_, i) => ({ id: i, name: "n" + i, ok: i % 2 === 0 })));
const parsed: Row[] = JSON.parse(text);
const parsedNames: string[] = JSON.parse('["a","b","c","d","e","f"]');
class User { name: string; age: number; private tags: string[] = []; constructor(name: string, age: number) { this.name = name; this.age = age; } add(t: string) { this.tags.push(t); } line(): string { let s = ""; for (let i = 0; i < N; i++) s = s + this.name + this.tags[i % 1] + tail[i]; return s; } get label(): string { return this.name + "!"; } title(): string { return this.name; } }
const users: User[] = [];
for (let i = 0; i < N; i++) { const u = new User("u" + i, i); u.add("t" + i); users.push(u); }
const map = new Map<string, string>(); for (let i = 0; i < N; i++) map.set("k" + i, "v" + i);
const record: Record<string, number> = {}; for (let i = 0; i < N; i++) record["k" + i] = i;
const words = "one two three four five six".split(" ");
const grid: string[][] = [words, words];
const literalRows = [{ id: 1, name: "a" }, { id: 2, name: "b" }];
function c01parsedField(): string { let s = ""; for (let i = 0; i < N; i++) s = s + parsed[i].name + tail[i]; return s; }
function c02parsedNumber(): string { let s = ""; for (let i = 0; i < N; i++) s = s + parsed[i].id + tail[i]; return s; }
function c03parsedElement(): string { let s = ""; for (let i = 0; i < N; i++) s = s + parsedNames[i] + tail[i]; return s; }
function c04argument(a: string, n: number): string { let s = ""; for (let i = 0; i < n; i++) s = s + a + tail[i]; return s; }
function c05argumentArray(rows: string[]): string { let s = ""; for (let i = 0; i < rows.length; i++) s = s + rows[i] + tail[i]; return s; }
function c06classField(): string { let s = ""; for (let i = 0; i < N; i++) s = s + users[i].name + tail[i]; return s; }
function c07classNumber(): string { let s = ""; for (let i = 0; i < N; i++) s = s + users[i].age + tail[i]; return s; }
function c08getter(): string { let s = ""; for (let i = 0; i < N; i++) s = s + users[i].label + tail[i]; return s; }
function c09method(): string { let s = ""; for (let i = 0; i < N; i++) s = s + users[i].title() + tail[i]; return s; }
function c10split(): string { let s = ""; for (let i = 0; i < N; i++) s = s + words[i] + tail[i]; return s; }
function c11mapGet(): string { let s = ""; for (let i = 0; i < N; i++) s = s + map.get("k" + i) + tail[i]; return s; }
function c12record(): string { let s = ""; for (const k of Object.keys(record)) s = s + record[k] + tail[0]; return s; }
function c13keys(): string { let s = ""; for (const k of Object.keys(record)) s = s + k + tail[0]; return s; }
function c14grid(): string { let s = ""; for (let i = 0; i < N; i++) s = s + grid[i % 2][i] + tail[i]; return s; }
function c15literalRows(): string { let s = ""; for (const r of literalRows) s = s + r.name + r.id + tail[0]; return s; }
function c16destructured(): string { let s = ""; for (const { name, id } of parsed) s = s + name + id + tail[0]; return s; }
function c17optional(): string { let s = ""; for (let i = 0; i < N; i++) s = s + (parsed[i].note ?? "-") + tail[i]; return s; }
function c18conditional(): string { let s = ""; for (let i = 0; i < N; i++) s = s + (i % 2 ? words[i] : "x") + tail[i]; return s; }
function c19charAt(): string { let s = ""; for (let i = 0; i < N; i++) s = s + text[i] + tail[i]; return s; }
function c20mapped(): string { const up = words.map((w) => w.toUpperCase()); let s = ""; for (let i = 0; i < N; i++) s = s + up[i] + tail[i]; return s; }
function c21entries(): string { let s = ""; for (const [k, v] of map) s = s + k + v + tail[0]; return s; }
function c22regex(): string { let s = ""; for (const m of "a1b2".matchAll(/([a-z])(\d)/g)) s = s + m[1] + m[2] + tail[0]; return s; }
function c23env(): string { let s = ""; for (let i = 0; i < N; i++) s = s + process.argv.length + (process.env.NO_SUCH_NAME ?? "") + tail[i]; return s; }
const lines: [string, string][] = [["c01", c01parsedField()], ["c02", c02parsedNumber()], ["c03", c03parsedElement()], ["c04", c04argument("arg", N)], ["c05", c05argumentArray(words)],
  ["c06", c06classField()], ["c07", c07classNumber()], ["c08", c08getter()], ["c09", c09method()], ["c10", c10split()], ["c11", c11mapGet()], ["c12", c12record()], ["c13", c13keys()], ["c14", c14grid()],
  ["c15", c15literalRows()], ["c16", c16destructured()], ["c17", c17optional()], ["c18", c18conditional()], ["c19", c19charAt()], ["c20", c20mapped()], ["c21", c21entries()], ["c22", c22regex()],
  ["c23", c23env()], ["line", users[0].line()]];
for (const [name, value] of lines) console.log(name, value);
