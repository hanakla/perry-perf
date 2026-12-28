// Benchmark: Nested loop performance
// Measures cache behavior and loop optimization
const SIZE = 3000;
const arr: number[] = [];
for (let i = 0; i < SIZE; i++) {
    arr[i] = i;
}

let sum = 0;
for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
        sum = sum + arr[i] + arr[j];
    }
}

console.log("sum:" + sum);
