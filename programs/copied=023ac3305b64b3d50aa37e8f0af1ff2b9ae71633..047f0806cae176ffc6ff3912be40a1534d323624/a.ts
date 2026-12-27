const prices = [120, 80];
try {
  console.log(withTax(prices));
} catch (e) {
  console.log(String(e));
}
const taxRate = 0.1;
function withTax(list: number[]) {
  return list.map((price) => price + price * taxRate).join(", ");
}
