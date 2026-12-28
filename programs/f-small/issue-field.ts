const printed: string[] = [], print = console.log.bind(console);
console.log = (text: any) => { printed.push(String(text)); };
try {
const node: any = { id: 1 };
Object.defineProperty(node, "text", {
  enumerable: true,
  configurable: true,
  get() {
    delete node.text;
    return "hello";
  },
});
console.log(JSON.stringify(node));
} catch (e) { printed.push(String(e)); }
print(JSON.stringify(printed));
