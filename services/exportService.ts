
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const ExportService = {
    // --- EXCEL EXPORT ---
    exportToExcel: (data: any[], fileName: string, sheetName: string = 'Data') => {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        XLSX.writeFile(workbook, `${fileName}_${new Date().toISOString().split('T')[0]}.xlsx`);
    },

    // --- PDF EXPORT ---
    exportToPDF: (columns: { header: string, dataKey: string }[], data: any[], fileName: string, title: string) => {
        const doc = new jsPDF();
        
        // Add Title
        doc.setFontSize(18);
        doc.text(title, 14, 22);
        
        // Add Date
        doc.setFontSize(11);
        doc.setTextColor(100);
        doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30);

        // Transform data for autotable
        const tableBody = data.map(row => {
            const newRow: any = {};
            columns.forEach(col => {
                // Handle nested objects if necessary, or simple access
                // Simple version:
                newRow[col.dataKey] = row[col.dataKey];
                
                // If the data is complex (object/array), stringify it for PDF
                if (typeof row[col.dataKey] === 'object') {
                     newRow[col.dataKey] = JSON.stringify(row[col.dataKey]);
                }
            });
            return newRow;
        });

        // Add Table
        autoTable(doc, {
            head: [columns.map(c => c.header)],
            body: tableBody.map(row => columns.map(c => row[c.dataKey])),
            startY: 40,
            theme: 'grid',
            styles: { fontSize: 8 },
            headStyles: { fillColor: [63, 81, 181] } // Indigo Color
        });

        doc.save(`${fileName}_${new Date().toISOString().split('T')[0]}.pdf`);
    }
};
