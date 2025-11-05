import Papa from "papaparse";
import { saveAs } from "file-saver";

export function parseCSV(file: File): Promise<any[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      complete: (result: any) => resolve(result.data),
      error: reject,
    });
  });
}

export function exportCSV(data: any[], fileName = "data.csv") {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, fileName);
}
