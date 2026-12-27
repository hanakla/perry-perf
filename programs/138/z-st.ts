import { DatabaseSync } from "node:sqlite";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const db = new DatabaseSync(":memory:"); const st = db.prepare("select 1 as a"); show("st.all", () => st.all().length); show("st.get", () => (st.get() as any).a); show("st.columns", () => st.columns().length); show("db.isTransaction", () => db.isTransaction); show("db.close", () => db.close());
const expected: string[] = ["st.all=1", "st.get=1", "st.columns=1", "db.isTransaction=false", "db.close=undefined"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
