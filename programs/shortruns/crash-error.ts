let wrong = 0;
for (let i = 0; i < 2000; i++) {
  const error: any = new Error("failed");
  Object.defineProperty(error, "details", { enumerable: true, get: () => Array.from({ length: 1000 }, (_, n) => ({ n })) });
  error.code = "E" + i;
  const logged: any = { ...error, time: i };
  if (logged.details.length !== 1000 || logged.code !== "E" + i || logged.time !== i) wrong++;
}
console.log(wrong);
