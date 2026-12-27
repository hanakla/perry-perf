// The example of the pull request.
class Money {
  cents: number;
  constructor(cents: number) { this.cents = cents; }
  valueOf() { return this.cents; }
  toString() { return "$" + (this.cents / 100).toFixed(2); }
}
const prices: any[] = [new Money(1250), new Money(300)];
let row = "";
for (const price of prices) row = row + price + ";";
console.log(row);
