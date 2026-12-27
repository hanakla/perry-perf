async function shippingFee(zone: number) {
  await null;
  const fees = [500, 800, 1200];
  return fees[zone];
}

const fee = await shippingFee(5);
console.log(fee ?? "no delivery");
export {};
