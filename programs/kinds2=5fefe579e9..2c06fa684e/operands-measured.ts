// The operands of the measurements: one form in each function.
const N = Number("40");
const names: string[] = [], nums: number[] = [], mixed: any[] = [], flags: any[] = [], objects: any[] = [];
class Id { n: number; constructor(n: number) { this.n = n; } toString() { return "#" + this.n; } }
for (let i = 0; i < N; i++) { names.push("name" + i); nums.push(i); mixed.push(i % 2 ? i : "m" + i); flags.push(i % 3 === 0); objects.push(new Id(i)); }
const id = (v: any): any => v;
let held = "";
function m01strings(): string { let s = ""; for (let i = 0; i < N; i++) s = s + names[i] + names[N - 1 - i]; return s; }
function m02numbers(): string { let s = ""; for (let i = 0; i < N; i++) s = s + nums[i] + nums[N - 1 - i]; return s; }
function m03mixed(): string { let s = ""; for (let i = 0; i < N; i++) s = s + mixed[i] + mixed[N - 1 - i]; return s; }
function m04booleans(): string { let s = ""; for (let i = 0; i < N; i++) s = s + flags[i] + flags[N - 1 - i]; return s; }
function m05objects(): string { let s = ""; for (let i = 0; i < N; i++) s = s + "[" + objects[i] + "]" + names[i]; return s; }
function m06call(): string { let s = ""; for (let i = 0; i < N; i++) s = s + names[i] + id(names[N - 1 - i]); return s; }
function m07locals(): string { let s = ""; for (let i = 0; i < N; i++) { const a = names[i]; s = s + a + names[N - 1 - i]; } return s; }
function m08module(): string { held = ""; for (let i = 0; i < N; i++) held = held + names[i] + names[N - 1 - i]; return held; }
function m09captured(): string { let s = ""; const clear = () => { s = "<"; }; clear(); for (let i = 0; i < N; i++) s = s + names[i] + names[N - 1 - i]; return s; }
const all = [m01strings, m02numbers, m03mixed, m04booleans, m05objects, m06call, m07locals, m08module, m09captured];
for (const f of all) console.log(f.name, f().length);
