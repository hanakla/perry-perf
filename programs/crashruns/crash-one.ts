const rows = (): number[][] => { const all: number[][] = []; for (let i = 0; i < 1000; i++) all.push([i]); return all; };
let wrong = 0;
for (let i = 0; i < 2000; i++) {
  const error: any = new Error("failed");
  Object.defineProperty(error, "rows", { enumerable: true, get: rows });
  error.code = "E" + i;
  const logged: any = { ...error };
  if (logged.code !== "E" + i) wrong++;
}
console.log(wrong);
