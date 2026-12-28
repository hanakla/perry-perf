const settings: Record<string, string> = {}
function* apply(action: string) {
  switch (action) {
    case "set":
      const KEY = "theme"
      settings[KEY] = "dark"
      break
    default:
      yield "start"
      settings[KEY] = "light" // the declaration of `KEY` has not run
  }
}
let shown = "no error"
try { for (const _ of apply("reset")); } catch (error) { shown = (error as Error).name }
console.log(shown, JSON.stringify(settings))
export {}
