const o = { s: "" };
const other = { s: "" };
let n = 0;
for (let i = 0; i < 300; i++) {
  o.s += "piece" + i + ",";
  other.s += "piece" + i + ",";
  n += (o.s.includes("," + i) ? 1 : 0) + (o.s.at(-1) === "," ? 1 : 0) + o.s.codePointAt(0)!;
}
console.log(n, o.s.length);
