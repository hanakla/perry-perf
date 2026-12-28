const o = { s: "" };
const other = { s: "" };
let n = 0;
for (let i = 0; i < 300; i++) {
  o.s += "piece" + i + ",";
  other.s += "piece" + i + ",";
  n += o.s.trimEnd().length + o.s.split(",").length + o.s.toUpperCase().length + o.s.replace("piece0", "").length;
}
console.log(n, o.s.length);
