function total(op: number, a: Float64Array) {
  let sum = 0;
  switch (op) {
    case 0:
      const WIDTH = 64;
      break;
    default:
      for (let i = 0; i < 64; i++) {
        for (let j = 0; j < WIDTH; j++) sum += a[i * 64 + j];
      }
  }
  return sum;
}
console.log(total(1, new Float64Array(4096)));
