// the largest resident memory of a program that grows one list of 6,000,000 numbers
const l: number[] = []; for (let i = 0; i < 6000000; i++) l.push(i);
console.log("one list of 6,000,000, max RSS in MB\t" + (process.resourceUsage().maxRSS / 1024).toFixed(1));
if (l.length === 5) console.log(l);
