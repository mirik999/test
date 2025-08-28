// importing from package
import writeXlsxFile from 'write-excel-file';

const typeMap = { string: String, number: Number, date: Date };

export class MyXlsProvider {
  static write({ filename, columns, rows }: { filename: string; columns: any[]; rows: any[] }) {
    columns.forEach((col) => delete col.type);
    rows.forEach((row) => row.forEach((cell) => (cell.type = typeMap[cell.type] || String)));

    writeXlsxFile([columns, ...rows], {
      // write-excel-file uses amount of symbols as width, so we need to convert pixels to symbols
      columns: columns.map((col) => ({ ...col, width: Math.round(col.width / 10) })),
      fileName: filename,
      dateFormat: 'yyyy-mm-dd'
    });
  }
}
