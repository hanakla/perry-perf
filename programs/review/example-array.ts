function* exportRows(format: string) {
  yield "start";
  switch (format) {
    case "csv":
      const columns = ["id", "name", "total"];
      yield columns[0];
      break;
    default:
      yield columns[0];
  }
}
const rows = exportRows("json");
console.log(rows.next().value);
try { console.log(rows.next().value); } catch (e) { console.log(String(e)); }
