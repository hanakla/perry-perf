// Methods of Buffer.prototype borrowed for a Uint8Array, on one line.
const B: any = Buffer.prototype
const u = (): any => new Uint8Array([5, 97, 0, 97])
const t = (f: () => any): string => { try { return String(f()) } catch (e: any) { return e.name } }
console.log([
  t(() => B.fill.call(u(), 'a').join()), t(() => B.indexOf.call(u(), 'a')), t(() => B.includes.call(u(), 'a')),
  t(() => { const a = u(); B.slice.call(a, 1)[0] = 9; return a.join() }), t(() => B.slice.call(u(), 1).constructor.name),
  t(() => B.toString.call(u(), 'hex')), t(() => B.toLocaleString.call(u()).length), t(() => B.equals.call(u(), u())),
].join('|'))
