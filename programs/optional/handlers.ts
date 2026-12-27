type Handler = (...args: any[]) => string;

const handlers: Handler[] = [
  (req: string, res?: string) => `handled ${req}`,
  (err: Error, req: string, res?: string) => `failed ${req}: ${err.message}`,
];

// An error handler takes three parameters, as in Express-style middleware.
const errorHandler = handlers.find((h) => h.length === 3);
console.log(handlers.map((h) => h.length));
console.log(errorHandler?.(new Error("timeout"), "/users") ?? "no error handler");
