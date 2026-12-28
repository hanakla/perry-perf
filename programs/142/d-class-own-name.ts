const name = (run: () => unknown): string => { try { return String(run()); } catch (error) { return `${(error as Error).name}: ${(error as Error).message}`; } };
console.log(name(() => {
  const same: any = class same { static z = new same(); w = 3; };
  return [same.z instanceof same, same.z.constructor === same, same.z.w, same.name].join(" ");
}));
export {};
