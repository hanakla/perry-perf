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
