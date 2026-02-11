
import React, { useState } from 'react';
import { Edit, Trash2, Plus, Search, Filter, Download, FileText, FileSpreadsheet, X, Eye } from 'lucide-react';
import { ExportService } from '../services/exportService';

interface Column {
  header: string;
  accessor: string;
  render?: (row: any) => React.ReactNode;
}

interface GenericTableProps {
  title: string;
  data: any[];
  columns: Column[];
  onAdd?: () => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
  onExport?: (type: 'pdf' | 'excel') => void; // Optional custom handler
}

export const GenericTable: React.FC<GenericTableProps> = ({ title, data, columns, onAdd, onEdit, onDelete, onExport }) => {
  const [filterText, setFilterText] = useState('');
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Filter data based on search text across all string columns
  const filteredData = data.filter(row => {
      if (!filterText) return true;
      return Object.values(row).some(val => 
          String(val).toLowerCase().includes(filterText.toLowerCase())
      );
  });

  const handleExport = (type: 'pdf' | 'excel') => {
      // If parent provided a custom handler, use it
      if (onExport) {
          onExport(type);
      } else {
          // Default Export Behavior
          if (type === 'excel') {
              // Flatten data for Excel (remove React elements from render)
              const exportData = filteredData.map(row => {
                  const newRow: any = {};
                  columns.forEach(col => {
                      newRow[col.header] = row[col.accessor];
                  });
                  return newRow;
              });
              ExportService.exportToExcel(exportData, title.replace(/\s+/g, '_'));
          } else if (type === 'pdf') {
              const pdfColumns = columns.map(c => ({ header: c.header, dataKey: c.accessor }));
              ExportService.exportToPDF(pdfColumns, filteredData, title.replace(/\s+/g, '_'), title);
          }
      }
      setShowExportMenu(false);
  };

  return (
    <div className="bg-white rounded-[24px] overflow-hidden flex flex-col h-full animate-fade-in border border-gray-100 shadow-sm relative">
      
      <div className="p-6 border-b border-gray-100 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h2>
          <p className="text-xs text-gray-500 font-bold mt-1 uppercase tracking-widest">Mengelola {filteredData.length} data</p>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full lg:w-auto items-center">
           <div className="relative flex-1 lg:w-64 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 pointer-events-none transition-colors" size={14} />
              <input 
                type="text" 
                placeholder="Cari data..." 
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
              />
              {filterText && (
                  <button onClick={() => setFilterText('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      <X size={12} />
                  </button>
              )}
           </div>

           {/* Filter Button */}
           <div className="relative">
               <button 
                onClick={() => setShowFilterMenu(!showFilterMenu)}
                className={`px-3 py-2.5 border border-gray-200 rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors flex items-center gap-2 ${showFilterMenu ? 'bg-gray-100 text-gray-900' : 'bg-transparent text-gray-500 hover:text-gray-900'}`}
               >
                   <Filter size={14}/> Filter
               </button>
               {showFilterMenu && (
                   <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 z-50 p-1.5 animate-scale-in">
                       <p className="text-[10px] font-black text-gray-400 uppercase px-2 py-1.5 tracking-widest">Urutan</p>
                       <button className="w-full text-left px-3 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">Terbaru</button>
                       <button className="w-full text-left px-3 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">Abjad</button>
                       <div className="h-px bg-gray-100 my-1"></div>
                       <button onClick={() => setShowFilterMenu(false)} className="w-full text-left px-3 py-2 text-xs text-red-500 hover:bg-red-50 rounded-lg font-bold">Reset Filter</button>
                   </div>
               )}
           </div>

           {/* Export Button */}
           <div className="relative">
               <button 
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="px-3 py-2.5 border border-gray-200 rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors flex items-center gap-2 bg-transparent text-gray-500 hover:text-gray-900"
               >
                   <Download size={14}/> Ekspor
               </button>
               {showExportMenu && (
                   <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 z-50 p-1.5 animate-scale-in">
                       <button 
                        onClick={() => handleExport('excel')} 
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-green-50 text-green-600 rounded-lg font-bold transition-colors"
                       >
                           <FileSpreadsheet size={14}/> Excel / CSV
                       </button>
                       <button 
                        onClick={() => handleExport('pdf')} 
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-red-50 text-red-600 rounded-lg font-bold transition-colors"
                       >
                           <FileText size={14}/> Cetak PDF
                       </button>
                   </div>
               )}
           </div>

           {onAdd && (
            <button onClick={onAdd} className="btn-primary px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md hover:scale-105 active:scale-95 whitespace-nowrap uppercase tracking-wide">
              <Plus size={14} />
              Tambah Baru
            </button>
           )}
        </div>
      </div>
      
      <div className="overflow-x-auto flex-1 custom-scrollbar">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-500 uppercase font-bold text-[10px] tracking-widest sticky top-0 z-10 border-b border-gray-100">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="px-6 py-4 whitespace-nowrap">{col.header}</th>
              ))}
              <th className="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredData.length > 0 ? (
              filteredData.map((row, rowIdx) => (
                <tr key={row.id || rowIdx} className="hover:bg-gray-50 transition-colors group">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-6 py-4 font-medium">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {onEdit && (
                        <button onClick={() => onEdit(row)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                          <Edit size={14} />
                        </button>
                      )}
                      {onDelete && (
                        <button onClick={() => onDelete(row)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-16 text-center text-gray-500">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
                        <Filter size={20} className="opacity-30" />
                    </div>
                    <p className="font-bold text-xs uppercase tracking-widest">Tidak Ada Data</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center text-[10px] text-gray-500 font-bold uppercase tracking-widest rounded-b-[24px]">
        <span>Menampilkan {filteredData.length} data</span>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-white disabled:opacity-30 transition-colors" disabled>Prev</button>
          <button className="px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-white transition-colors">Next</button>
        </div>
      </div>
    </div>
  );
};
