// the largest resident memory of a program that grows 500 lists of 10,000 numbers side by side
const lists: number[][] = []; for (let k = 0; k < 500; k++) lists.push([]);
for (let i = 0; i < 10000; i++) for (let k = 0; k < 500; k++) lists[k].push(i);
console.log("500 lists of 10,000, max RSS in MB\t" + (process.resourceUsage().maxRSS / 1024).toFixed(1));
if (lists.length === 5) console.log(lists);
