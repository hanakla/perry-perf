const o = { s: "" };
const other = { s: "" };
let n = 0;
for (let i = 0; i < 300; i++) {
  o.s += "piece" + i + ",";
  other.s += "piece" + i + ",";
  n += o.s.length + o.s.charCodeAt(o.s.length - 2) + o.s.indexOf("piece" + i) + o.s.lastIndexOf(",");
}
console.log(n, o.s.length);
