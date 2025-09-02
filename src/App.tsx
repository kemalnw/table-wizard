import React from 'react';
import { DataProvider } from './context/DataContext';
import { ColumnBuilder } from './components/ColumnBuilder';
import { DataInput } from './components/DataInput';
import { TableDisplay } from './components/TableDisplay';
import { Stepper } from './components/Stepper';

function App() {
  const steps = [
    {
      title: 'Column Builder',
      content: <ColumnBuilder />,
    },
    {
      title: 'Data Input',
      content: <DataInput />,
    },
    {
      title: 'Table Display & Export',
      content: <TableDisplay />,
    },
  ];

  return (
    <DataProvider>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Table Builder App</h1>
            <p className="mt-2 text-gray-600">
              Create custom tables, add data, and export to PDF
            </p>
          </div>

          <Stepper steps={steps} />
        </div>
      </div>
    </DataProvider>
  );
}

export default App;
