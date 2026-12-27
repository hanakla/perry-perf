const orders = [{ id: 1, total: 120 }, { id: 2, total: 80 }];
try {
  console.log(summarize(orders));
} catch (e) {
  console.log(String(e));
}
const Report = class {
  static currency = "EUR";
  lines: string[] = [];
  add(line: string) { this.lines.push(line); return this; }
};
function summarize(list: { id: number; total: number }[]) {
  const report = new Report();
  for (const order of list) report.add(`${order.id}: ${order.total}`);
  return report.lines.join(", ");
}
// Node:  ReferenceError: Cannot access 'Report' before initialization
// main:  1: 120, 2: 80

