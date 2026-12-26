// What the elements of a string pattern do afterwards, typed and untyped.
const hex = (s: string): string => { let o = ""; for (let i = 0; i < s.length; i++) o += s.charCodeAt(i).toString(16) + "."; return o + s.length; };
function typedUse(src: string): string {
  const [a, b, c = "zz"] = src;
  let r = hex(a) + " " + hex(b) + " " + hex(a + b) + " " + hex(b + a + c) + " " + hex(`${a}-${b}`);
  r += ` ${a === b} ${a < b} ${a > b} ${a === "é"} ${"é" === a} ${a !== "€"} ${a == b}`;
  r += ` ${a.length} ${b.length} ${a.charCodeAt(0)} ${a.codePointAt(0)} ${hex(a[0])} ${a[1] === undefined} ${hex(a.charAt(0))}`;
  r += ` ${hex(a.toUpperCase())} ${hex(a.slice(0, 1))} ${a.indexOf(b)} ${(a + b).indexOf(b)} ${a.startsWith("é")} ${hex(a.repeat(3))} ${hex(a.padStart(3, b))}`;
  switch (a) { case "a": r += " A"; break; case "é": r += " E"; break; case "€": r += " EU"; break; case "😀": r += " G"; break; default: r += " ?"; }
  return r;
}
function anyUse(src: any): string {
  let a: any, b: any;
  [a, b] = src;
  const m = new Map<any, any>([["é", 1], ["€", 2], ["😀", 3], ["a", 4]]);
  const s = new Set<any>([a, b, a]);
  const o: any = { é: 1, "€": 2, "😀": 3, a: 4 };
  let r = `${m.get(a)} ${m.get(b)} ${s.size} ${s.has("é")} ${s.has("a")} ${o[a]} ${o[b]} ${a in o} ${JSON.stringify([a, b])} ${typeof a} ${a?.length} ${b?.length}`;
  r += ` ${["é", "€", "a", "😀"].indexOf(a)} ${["é", "€", "a", "😀"].includes(b)} ${[b, a].sort().join("")} ${Number(a)} ${+b} ${!!a} ${a + 1} ${hex(String(a) + String(b))}`;
  r += ` ${a === "é"} ${a == "é"} ${String(a).localeCompare("e")} ${encodeURIComponent(String(a))} ${[...String(a)].length}`;
  return r;
}
for (const t of ["ab", "éa", "a€", "€é", "😀é", "é😀", "é", "12", " x", "é€".repeat(50), "a" + "é".repeat(30)]) {
  console.log(typedUse(t + (t.length < 2 ? "q" : "")));
  console.log(anyUse(t));
}
