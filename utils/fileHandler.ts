import * as XLSX from 'xlsx';
import { ColumnConfig, DataRow, ExportFormat } from '../types';

/**
 * Parses a file (CSV/XLSX) and returns the headers and raw data array.
 */
export const parseFile = async (file: File): Promise<{ headers: string[], rows: any[][] }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // Parse as array of arrays to handle headers manually
        const jsonData = XLSX.utils.sheet_to_json<any[]>(worksheet, { header: 1, defval: "" });
        
        if (jsonData.length === 0) {
          reject(new Error("빈 파일입니다."));
          return;
        }

        const headers: string[] = [];
        const firstRow = jsonData[0];

        // Process headers
        for (let i = 0; i < firstRow.length; i++) {
          const val = firstRow[i];
          // Determine if header is empty
          if (val === undefined || val === null || String(val).trim() === '') {
            headers.push("EMPTY");
          } else {
            headers.push(String(val));
          }
        }

        const rows = jsonData.slice(1);
        resolve({ headers, rows });

      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = (error) => reject(error);
    reader.readAsBinaryString(file);
  });
};

/**
 * Generates the final dataset based on user's column configuration.
 */
export const processDataForExport = (
  rawHeaders: string[],
  rawRows: any[][],
  columns: ColumnConfig[]
): DataRow[] => {
  const visibleColumns = columns.filter(c => c.isVisible);
  
  // Map rows to new objects
  return rawRows.map(row => {
    const newRow: DataRow = {};
    visibleColumns.forEach(col => {
      // Find the original index based on ID (assuming ID is index string)
      const index = parseInt(col.id);
      // Use the currentName as the key
      newRow[col.currentName] = row[index];
    });
    return newRow;
  });
};

/**
 * Triggers a download of the processed data.
 */
export const downloadData = (data: DataRow[], fileName: string, format: ExportFormat) => {
  const baseName = fileName.substring(0, fileName.lastIndexOf('.')) || fileName;
  const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const outFileName = `${baseName}_processed_${timestamp}.${format}`;

  if (format === 'json') {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, outFileName);
  } else {
    // Convert to Worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Processed Data");
    // Write file
    XLSX.writeFile(workbook, outFileName);
  }
};

const triggerDownload = (url: string, name: string) => {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
