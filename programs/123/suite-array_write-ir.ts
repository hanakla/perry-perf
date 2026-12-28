// Benchmark: Array write performance
// Measures sequential array write with bounds checking
const SIZE = 10000000;
const arr: number[] = [];
for (let i = 0; i < SIZE; i++) {
    arr[i] = 0;
}

for (let i = 0; i < arr.length; i++) {
    arr[i] = i;
}

console.log("checksum:" + arr[SIZE - 1]);
