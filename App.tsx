import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { Layout, RotateCcw } from 'lucide-react';
import FileUpload from './components/FileUpload';
import DataPreview from './components/DataPreview';
import ColumnManager from './components/ColumnManager';
import { ColumnConfig, ExportFormat } from './types';
import { parseFile, processDataForExport, downloadData } from './utils/fileHandler';

const App: React.FC = () => {
  const [columns, setColumns] = useState<ColumnConfig[]>([]);
  const [rawHeaders, setRawHeaders] = useState<string[]>([]);
  const [rawRows, setRawRows] = useState<any[][]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileLoaded = async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      setFileName(file.name);
      const { headers, rows } = await parseFile(file);
      
      setRawHeaders(headers);
      setRawRows(rows);

      // Initialize columns
      const initialColumns: ColumnConfig[] = headers.map((header, index) => ({
        id: index.toString(),
        originalName: header,
        currentName: header,
        isVisible: true,
      }));
      setColumns(initialColumns);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "파일을 읽는 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleVisibility = (id: string) => {
    setColumns(prev => prev.map(col => 
      col.id === id ? { ...col, isVisible: !col.isVisible } : col
    ));
  };

  const handleRename = (id: string, newName: string) => {
    setColumns(prev => prev.map(col => 
      col.id === id ? { ...col, currentName: newName } : col
    ));
  };

  const handleReset = () => {
    setColumns([]);
    setRawHeaders([]);
    setRawRows([]);
    setFileName('');
    setError(null);
  };

  const handleExport = (format: ExportFormat) => {
    try {
      const processedData = processDataForExport(rawHeaders, rawRows, columns);
      downloadData(processedData, fileName, format);
    } catch (err) {
      console.error(err);
      alert("데이터 내보내기 중 오류가 발생했습니다.");
    }
  };

  const hasData = rawRows.length > 0;

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shadow-sm z-30">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg shadow-lg">
            <Layout className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">DataPrep Pro</h1>
            <p className="text-xs text-slate-500">데이터 전처리 플랫폼</p>
          </div>
        </div>
        {hasData && (
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
              {fileName}
            </span>
            <button 
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-red-600 hover:border-red-200 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              초기화
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600 mb-4"></div>
            <p className="text-indigo-800 font-medium">데이터 분석 중...</p>
          </div>
        )}

        {!hasData ? (
          <div className="flex-1 flex items-center justify-center p-6 animate-fade-in">
             <div className="w-full max-w-4xl">
               <FileUpload onFileLoaded={handleFileLoaded} />
               {error && (
                 <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-lg text-center border border-red-100">
                   {error}
                 </div>
               )}
             </div>
          </div>
        ) : (
          <>
            <div className="flex-1 flex flex-col min-w-0 bg-slate-100 p-6 overflow-hidden">
               <div className="flex items-center justify-between mb-4">
                 <h2 className="text-lg font-bold text-slate-700">데이터 미리보기</h2>
                 <span className="text-sm text-slate-500">총 {rawRows.length}개 행</span>
               </div>
               <DataPreview 
                 headers={rawHeaders} 
                 rows={rawRows} 
                 columns={columns} 
               />
            </div>
            
            <ColumnManager 
              columns={columns}
              onToggleVisibility={handleToggleVisibility}
              onRename={handleRename}
              onExport={handleExport}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;
