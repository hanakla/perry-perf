process.on("uncaughtException", (e) => { console.log(String(e)); });
class Tree {
  children: Tree[] = [];
  static root = Tree.build(3);
  static build(count: number) {
    class Builder { make() { return new Tree(); } }
    const tree = new Tree();
    for (let i = 0; i < count; i++) tree.children.push(new Builder().make());
    return tree;
  }
}
console.log(Tree.root.children.length);
