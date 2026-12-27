function average(
  result = (() => {
    let sum = 0;
    for (let i = 0; i < prices.length; i++) sum += prices[i];
    return sum / prices.length;
  })(),
  prices = [2, 90],
) {
  return result;
}
try { console.log(average()); } catch (e: any) { console.log(String(e)); }
