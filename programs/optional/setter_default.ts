class K {
  x: any;
  set plain(v: any) { this.x = v; }
  set defaulted(v: any = 1) { this.x = v; }
}
class Only {
  x: any;
  set defaulted(v: any = 1) { this.x = v; }
}
const length = (o: any, p: string) => Object.getOwnPropertyDescriptor(o, p)!.set!.length;
console.log(length(K.prototype, "plain"), length(K.prototype, "defaulted"), length(Only.prototype, "defaulted"),
  Object.getOwnPropertyDescriptor(Only.prototype, "defaulted")!.set!.length);
