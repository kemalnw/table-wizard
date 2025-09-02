export interface Column {
  id: string;
  name: string;
  type: 'text' | 'number' | 'date';
}

export interface DataRow {
  id: string;
  [key: string]: unknown;
}

export interface DataContextType {
  columns: Column[];
  data: DataRow[];
  setColumns: (columns: Column[]) => void;
  addColumn: (column: Column) => void;
  removeColumn: (id: string) => void;
  setData: (data: DataRow[]) => void;
  addDataRow: (row: DataRow) => void;
  removeDataRow: (id: string) => void;
  updateDataRow: (id: string, updates: Partial<DataRow>) => void;
}