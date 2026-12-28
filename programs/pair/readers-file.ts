import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
function grown(tail: string) {
  const o = { s: "g".repeat(300) };
  for (let i = 0; i < 9; i++) o.s += "-" + i;
  o.s += tail;
  return o;
}
const b = grown("key");
const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "append-")), "out.txt");
fs.writeFileSync(file, b.s);
b.s += "more";
fs.appendFileSync(file, b.s);
console.log(fs.readFileSync(file, "utf8") === grown("key").s + b.s);
fs.rmSync(path.dirname(file), { recursive: true });
