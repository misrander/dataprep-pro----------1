export interface ColumnConfig {
  id: string;          // Unique identifier (usually original index)
  originalName: string; // The header found in the file
  currentName: string;  // The name currently assigned by the user
  isVisible: boolean;  // Whether to include this column in output
}

export interface DataRow {
  [key: string]: any;
}

export type ExportFormat = 'csv' | 'json';
