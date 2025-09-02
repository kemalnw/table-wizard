import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useData } from '../hooks/useData';
import { type DataRow } from '../context/types';
import { Plus, Trash2 } from 'lucide-react';

export const DataInput: React.FC = () => {
  const { columns, data, addDataRow, removeDataRow, updateDataRow } = useData();
  const [currentRow, setCurrentRow] = useState<Record<string, string>>({});

  const handleInputChange = (columnId: string, value: string) => {
    setCurrentRow(prev => ({
      ...prev,
      [columnId]: value,
    }));
  };

  const handleAddRow = () => {
    if (columns.length === 0) return;

    const newRow: DataRow = {
      id: `row_${Date.now()}`,
      ...currentRow,
    };

    addDataRow(newRow);
    setCurrentRow({});
  };

  const handleRemoveRow = (id: string) => {
    removeDataRow(id);
  };

  const handleUpdateRow = (rowId: string, columnId: string, value: string) => {
    updateDataRow(rowId, { [columnId]: value });
  };

  if (columns.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Data Input</h2>
        <p className="text-gray-500">Please add columns first before entering data.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Data Input</h2>

      {/* Add new row form */}
      <div className="p-4 border border-gray-200 rounded-md">
        <h3 className="text-lg font-medium mb-3">Add New Row</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
          {columns.map((column) => (
            <div key={column.id}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {column.name}
              </label>
              <Input
                type={column.type === 'number' ? 'number' : column.type === 'date' ? 'date' : 'text'}
                value={currentRow[column.id] || ''}
                onChange={(e) => handleInputChange(column.id, e.target.value)}
                placeholder={`Enter ${column.name}`}
              />
            </div>
          ))}
        </div>
        <Button onClick={handleAddRow} className="flex items-center gap-2">
          <Plus size={16} />
          Add Row
        </Button>
      </div>

      {/* Existing data rows */}
      {data.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Existing Data:</h3>
          <div className="space-y-2">
            {data.map((row, index) => (
              <div key={row.id} className={`flex items-start justify-between p-3 rounded-md ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white border border-gray-200'}`}>
                <div className="flex items-start gap-3 flex-1">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 flex-1">
                    {columns.map((column) => (
                      <div key={column.id}>
                        <span className="text-sm font-medium text-gray-600">{column.name}:</span>
                        <Input
                          type={column.type === 'number' ? 'number' : column.type === 'date' ? 'date' : 'text'}
                          value={String(row[column.id] || '')}
                          onChange={(e) => handleUpdateRow(row.id, column.id, e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="ml-3 flex-shrink-0">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleRemoveRow(row.id)}
                    className="flex items-center gap-2"
                  >
                    <Trash2 size={14} />
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};