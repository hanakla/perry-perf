const settings: Record<string, string> = {}
function apply(action: string, value: string) {
  switch (action) {
    case "set":
      const KEY = "theme"
      settings[KEY] = value
      break
    case "reset":
      settings[KEY] = "light" // `KEY` is in scope, its declaration has not run
  }
}
let shown = "no error"
try { apply("reset", "") } catch (error) { shown = (error as Error).name }
console.log(shown, JSON.stringify(settings))
