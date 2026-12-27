class Order {
  total: number;
  constructor(total: number) { this.total = total; }
  async load() { await null; return this.total; }
}
const order = new Order(1200);
Object.assign(order, JSON.parse('{"total":"unpaid"}'));
console.log(await order.load());
export {};
