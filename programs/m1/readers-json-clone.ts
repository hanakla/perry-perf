function grown(tail: string) {
  const o = { s: "g".repeat(300) };
  for (let i = 0; i < 9; i++) o.s += "-" + i;
  o.s += tail;
  return o;
}
const b = grown("key");
const json = JSON.stringify({ text: grown('"\n').s, list: [grown("é").s] });
console.log(json.length, JSON.parse(json).text === grown('"\n').s, JSON.parse(json).list[0].slice(-3));
console.log(structuredClone(b).s === b.s, Buffer.from(b.s).toString("utf8") === b.s, encodeURIComponent(b.s).length);
