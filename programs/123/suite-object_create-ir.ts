// Benchmark: Object creation and field access
// Measures object allocation overhead
const ITERATIONS = 1000000;

class Point {
    x: number;
    y: number;
    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }
}

let sum = 0;
for (let i = 0; i < ITERATIONS; i++) {
    const p = new Point(i, i + 1);
    sum = sum + p.x + p.y;
}

console.log("sum:" + sum);
