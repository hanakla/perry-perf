const p: any = Promise.resolve(1);
p.then = 1;
try {
  p.then(() => 2);
} catch (e: any) {
  console.log(`${e.name}: ${e.message}`);
}
