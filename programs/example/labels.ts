function labels(level: number): string[] {
  const out: string[] = [];
  switch (level) {
    case 0:
      const tag = (name: string) => "[" + name + "]";
      out.push(tag("debug"));
    case 1:
      out.push(tag("info"));
  }
  return out;
}
console.log(labels(0).join());
