const node: any = { id: 1 };
Object.defineProperty(node, "text", {
  enumerable: true,
  configurable: true,
  get() {
    delete node.text;
    return JSON.stringify(node, null, 1).length;
  },
});
console.log(JSON.stringify(node, null, 1));
