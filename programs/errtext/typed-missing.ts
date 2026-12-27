function typedMissing(typed: Int8Array) {
  (typed as any).missing();
}
function typedLength(typed: Int8Array) {
  (typed as any).length();
}
for (const call of [typedMissing, typedLength]) {
  try {
    call(new Int8Array(2));
  } catch (e) {
    console.log((e as Error).message);
  }
}
