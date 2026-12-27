// The loops of the measurement, one function each, for reading their machine code.
const N = Number("2000");
const names: string[] = [], flags: any[] = [];
for (let i = 0; i < N; i++) { names.push("name" + i); flags.push(i % 3 === 0); }
function strings(): number { let s = "", t = 0; for (let i = 0; i < N; i++) { s = s + names[i] + names[N - 1 - i]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function booleans(): number { let s = "", t = 0; for (let i = 0; i < N; i++) { s = s + flags[i] + flags[N - 1 - i]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
function four(): number { let s = "", t = 0; for (let i = 0; i < N; i++) { s = s + names[i] + names[N - 1 - i] + names[i] + names[N - 1 - i]; if (i % 20 === 19) { t += s.length; s = ""; } } return t; }
console.log(strings(), booleans(), four());
