const after = (read: (o: any) => any): string => {
  const e: any = new Error("a");
  Object.defineProperty(e, "g", { enumerable: true, get() { return 1; } });
  read(e);
  e.message = "b";
  return e.stack.split("\n")[0].slice(7);
};
const forms: [string, (o: any) => any][] = [["none", () => 0], ["spread", (o) => ({ ...o })], ["assign", (o) => Object.assign({}, o)], ["rest", (o) => { const { x, ...r } = o; return r; }], ["keys", Object.keys], ["values", Object.values], ["entries", Object.entries], ["JSON", (o) => JSON.stringify(o)], ["in", (o) => { for (const _ in o); }], ["enumerable", (o) => o.propertyIsEnumerable("stack")]];
console.log(forms.map(([name, read]) => name + "=" + after(read)).join(" "));
