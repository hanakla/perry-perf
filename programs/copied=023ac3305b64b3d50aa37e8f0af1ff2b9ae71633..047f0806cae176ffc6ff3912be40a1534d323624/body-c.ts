const prices = [120, 80];
try {
  console.log(withTax(prices));
} catch (e) {
  console.log(String(e));
}
const taxRate = 0.1;
class Line {
  total: number;
  constructor(price: number) { this.total = price + price * taxRate; }
}
function withTax(list: number[]) {
  return list.map((price) => new Line(price).total).join(", ");
}
console.log(withTax(prices));
