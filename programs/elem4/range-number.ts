// Nothing writes the array: an index past its end reads `undefined`, which is no number.
function add(n: number): string { return typeof n + " " + (n === undefined) + " " + (n + 1); }
function local(): string {
  const a = [10, 20, 30];
  const v: number = a[5];
  return (v === undefined) + " " + typeof v + " " + (v + 1) + " " + `${v}`;
}
function argument(): string { const a = [10, 20, 30]; return add(a[5]) + " | " + add(a[1]); }
function at(i: number): string {
  const a: number[] = [10, 20, 30];
  const v: number = a[i];
  return (v === undefined) + " " + typeof v + " | " + add(a[i]);
}
console.log(local(), "|", argument(), "|", at(7), "|", at(2));
