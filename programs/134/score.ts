const first = clampScore(120, 100);
const min = Math.min;

function clampScore(score: number, limit: number) {
  return min(score, limit);
}
console.log(first);
// Node: ReferenceError: Cannot access 'min' before initialization
// main: 100
