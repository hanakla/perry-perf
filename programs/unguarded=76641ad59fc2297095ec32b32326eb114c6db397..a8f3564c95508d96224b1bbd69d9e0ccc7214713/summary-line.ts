const lines: string[] = []; const print = (...a: unknown[]) => { lines.push(a.join(' ')); };
const show = async (label: string, run: () => unknown) => {
  try { print(label, await run()); } catch (e) { print(label, String(e)); }
};
show("report", () => summarize([120, 80]));
show("query", () => parse("a=1&b=2"));
show("upload", async () => new Upload(await readName()).name);

const Report = class {
  lines: string[] = [];
  add(line: string) { this.lines.push(line); return this; }
};
class Message { text = "message"; }
class Upload { name: string; constructor(name: string) { this.name = name; } }

function summarize(totals: number[]) {
  const report = new Report();
  for (const total of totals) report.add(`total ${total}`);
  return report.lines.join(", ");
}
function parse(text: string) {
  class Query extends Message { pairs = text.split("&"); }
  return new Query().pairs.length;
}
async function readName() { return "notes.txt"; }

setTimeout(() => console.log(lines.join(' # ')), 20);
