const rows = (): any[] => { const all: any[] = []; for (let i = 0; i < 600; i++) all.push({ i, text: "z" + i }); return all; };
let wrong = 0;
for (let i = 0; i < 2000; i++) {
  const date: any = new Date(0);
  date.first = { i };
  Object.defineProperty(date, "rows", { enumerable: true, get: rows });
  date.label = "L" + i;
  const copy: any = { ...date, tail: 7 };
  if (copy.label !== "L" + i || copy.first.i !== i) wrong++;
}
console.log(wrong);
