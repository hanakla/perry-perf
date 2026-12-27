// the largest resident memory of a program that grows one list of 95,000 numbers after another
let sink = 0;
for (let r = 0; r < 200; r++) { const l: number[] = []; for (let i = 0; i < 95000; i++) l.push(i); sink += l.length; }
console.log("one list of 95,000, max RSS in MB\t" + (process.resourceUsage().maxRSS / 1024).toFixed(1));
if (sink === 0.5) console.log(sink);
