const o = { s: "" };
const other = { s: "" };
let n = 0;
for (let i = 0; i < 300; i++) {
  o.s += "piece" + i + ",";
  other.s += "piece" + i + ",";
  n += (o.s === other.s ? 1 : 0) + (o.s < other.s + "a" ? 1 : 0) + (o.s.endsWith(i + ",") ? 1 : 0);
}
console.log(n, o.s.length);
