const lines: string[] = []; const print = (...a: unknown[]) => { lines.push(a.join(' ')); };
const show = (label: string, run: () => unknown) => {
  try { print(label, run()); } catch (e) { print(label, String(e)); }
};
show("total", () => total([120, 80]));
show("average", () => average([120, 80]));
let rate = 1.1;
const digits = 2;
function total(prices: number[]) { return prices.map((price) => price * rate).join(); }
function average(prices: number[]) {
  const mean = prices.reduce((sum, price) => sum + price, 0) / prices.length;
  return (() => mean.toFixed(digits))();
}

setTimeout(() => console.log(lines.join(' # ')), 20);
