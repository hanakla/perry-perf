async function push(arr: number[], v: number): Promise<void> { arr.push(v); }
function sum(arr: number[]): number { let s = 0; for (let i = 0; i < arr.length; i++) s += arr[i]; return s; }
function bump(arr: number[]): void { for (let i = 0; i < arr.length; i++) arr[i] = arr[i] + 1; }
async function main() {
  const samples: number[] = [];
  const holder = { samples };
  for (let i = 0; i < 2000; i++) {
    await push(samples, i);
    if (i === 15 || i === 16 || i === 1999) console.log(i, samples.length, sum(holder.samples));
  }
  bump(holder.samples);
  console.log(samples.length, sum(samples), sum(holder.samples));
}
main();
