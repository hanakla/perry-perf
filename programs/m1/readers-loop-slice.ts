const o = { s: "" };
const other = { s: "" };
let n = 0;
for (let i = 0; i < 300; i++) {
  o.s += "piece" + i + ",";
  other.s += "piece" + i + ",";
  n += o.s.slice(-4).length + o.s.substring(3, 9).length + (o.s[o.s.length - 1] === "," ? 1 : 0);
}
console.log(n, o.s.length);
