// One function for each measured form, for reading the generated code.
const N = 40;
const names: string[] = [], nums: number[] = [], mixed: any[] = [];
for (let i = 0; i < N; i++) { names.push("name" + i); nums.push(i); mixed.push(i % 2 ? i : "m" + i); }
function strings(): string { let s = ""; for (let i = 0; i < N; i++) s = s + names[i] + names[N - 1 - i]; return s; }
function numbers(): string { let s = ""; for (let i = 0; i < N; i++) s = s + nums[i] + nums[N - 1 - i]; return s; }
function anys(): string { let s = ""; for (let i = 0; i < N; i++) s = s + mixed[i] + mixed[N - 1 - i]; return s; }
function bracketed(): string { let s = ""; for (let i = 0; i < N; i++) s = s + "[" + names[i] + "]"; return s; }
console.log(strings(), numbers(), anys(), bracketed());
