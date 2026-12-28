const same: any = class same { static z = new same(); w = 3; };
console.log([same.z instanceof same, same.z.constructor === same, same.z.w, same.name].join(" "));
export {};
