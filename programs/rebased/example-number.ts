function* exportRows(format: string) {
  yield "start";
  switch (format) {
    case "csv":
      const columns = 3;
      yield columns;
      break;
    default:
      yield columns;
  }
}
const rows = exportRows("json");
console.log(rows.next().value);
try { console.log(rows.next().value); } catch (e) { console.log(String(e)); }
