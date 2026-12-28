let log = "";
const user: any = { name: "Ann" };
Object.defineProperty(user, "toJSON", {
  get() {
    log = JSON.stringify({ events: [{ id: 7 }] });
    return (key: string) => `key=${key}`;
  },
});
console.log(JSON.stringify({ owner: user }));
console.log(log);
