import React from 'react';
import { Button } from './ui/button';
import { useData } from '../hooks/useData';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const PDFExport: React.FC = () => {
  const { columns, data } = useData();

  const handleExportPDF = () => {
    if (columns.length === 0 || data.length === 0) {
      alert('No data to export. Please add columns and data first.');
      return;
    }

    try {
      const pdf = new jsPDF('p', 'mm', 'a4');

      // Add title
      pdf.setFontSize(20);
      pdf.text('Table Data Export', 20, 20);

      // Prepare table data
      const tableHeaders = columns.map(col => col.name);
      const tableData = data.map(row =>
        columns.map(col => String(row[col.id] || ''))
      );

      // Add table using autoTable plugin
      autoTable(pdf, {
        head: [tableHeaders],
        body: tableData,
        startY: 30,
        styles: {
          fontSize: 10,
          cellPadding: 3,
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold',
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { top: 30 },
      });

      // Add footer with metadata
      const pageHeight = pdf.internal.pageSize.height;
      pdf.setFontSize(8);
      pdf.text(`Generated on: ${new Date().toLocaleString()}`, 20, pageHeight - 20);
      pdf.text(`Total rows: ${data.length}`, 20, pageHeight - 15);

      pdf.save('table-data.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  if (columns.length === 0 || data.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Export Options</h2>
        <Button onClick={handleExportPDF} className="flex items-center gap-2">
          <Download size={16} />
          Export to PDF
        </Button>
      </div>
    </div>
  );
};