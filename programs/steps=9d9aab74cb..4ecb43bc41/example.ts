const votes = [0, 2, 2, 1, 2];
const counts = new Uint32Array(3);
for (const choice of votes) counts[choice]++;
console.log(JSON.stringify({ ...counts }));
