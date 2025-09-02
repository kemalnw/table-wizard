import React, { useState, type ReactNode } from 'react';
import { DataContext } from './data-context-instance';
import { type Column, type DataRow, type DataContextType } from './types';

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [columns, setColumns] = useState<Column[]>([]);
  const [data, setData] = useState<DataRow[]>([]);

  const addColumn = (column: Column) => {
    setColumns(prev => [...prev, column]);
  };

  const removeColumn = (id: string) => {
    setColumns(prev => prev.filter(col => col.id !== id));
    // Also remove the column data from all rows
    setData(prev => prev.map(row => {
      const newRow = { ...row };
      delete newRow[id];
      return newRow;
    }));
  };

  const addDataRow = (row: DataRow) => {
    setData(prev => [...prev, row]);
  };

  const removeDataRow = (id: string) => {
    setData(prev => prev.filter(row => row.id !== id));
  };

  const updateDataRow = (id: string, updates: Partial<DataRow>) => {
    setData(prev => prev.map(row =>
      row.id === id ? { ...row, ...updates } : row
    ));
  };

  const value: DataContextType = {
    columns,
    data,
    setColumns,
    addColumn,
    removeColumn,
    setData,
    addDataRow,
    removeDataRow,
    updateDataRow,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};