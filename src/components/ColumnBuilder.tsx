import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useData } from '../hooks/useData';
import { type Column } from '../context/types';
import { Trash2, Plus } from 'lucide-react';

export const ColumnBuilder: React.FC = () => {
  const { columns, addColumn, removeColumn } = useData();
  const [columnName, setColumnName] = useState('');
  const [columnType, setColumnType] = useState<'text' | 'number' | 'date'>('text');

  const handleAddColumn = () => {
    if (columnName.trim()) {
      const newColumn: Column = {
        id: `col_${Date.now()}`,
        name: columnName.trim(),
        type: columnType,
      };
      addColumn(newColumn);
      setColumnName('');
      setColumnType('text');
    }
  };

  const handleRemoveColumn = (id: string) => {
    removeColumn(id);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Column Builder</h2>

      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Column name"
          value={columnName}
          onChange={(e) => setColumnName(e.target.value)}
          className="flex-1"
        />
        <Select value={columnType} onValueChange={(value) => setColumnType(value as 'text' | 'number' | 'date')}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="text">Text</SelectItem>
            <SelectItem value="number">Number</SelectItem>
            <SelectItem value="date">Date</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={handleAddColumn} className="flex items-center gap-2">
          <Plus size={16} />
          Add Column
        </Button>
      </div>

      {columns.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Current Columns:</h3>
          <div className="space-y-2">
            {columns.map((column) => (
              <div key={column.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <span className="font-medium">{column.name}</span>
                  <span className="ml-2 text-sm text-gray-500">({column.type})</span>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleRemoveColumn(column.id)}
                  className="flex items-center gap-2"
                >
                  <Trash2 size={14} />
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};