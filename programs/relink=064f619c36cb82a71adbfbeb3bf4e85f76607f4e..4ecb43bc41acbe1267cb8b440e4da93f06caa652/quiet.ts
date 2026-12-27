// No built-in member is called directly, so the write guard stays off.
const link: any = { inherited: 'link' }
const constructors: any[] = [RangeError, CustomEvent, File, Int16Array, Map]
for (const constructor of constructors) Object.setPrototypeOf(constructor, link)
Reflect.setPrototypeOf(MessageEvent, null)
const kept = constructors.map((c) => `${c.name}:${Object.getPrototypeOf(c) === link}`)
const print = console.log
print([...kept, `MessageEvent:${Object.getPrototypeOf(MessageEvent) === null}`].join(' '))
