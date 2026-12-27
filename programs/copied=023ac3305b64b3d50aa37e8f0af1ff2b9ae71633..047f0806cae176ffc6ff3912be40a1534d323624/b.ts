try {
  console.log(describe("book", 12));
} catch (e) {
  console.log(String(e));
}
class Item {
  constructor(name: string, price: number) { this.name = name; this.price = price; }
  name: string;
  price: number;
}
function describe(name: string, price: number) {
  const make = () => new Item(name, price);
  return make().name;
}
