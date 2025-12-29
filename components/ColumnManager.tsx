import React from 'react';
import { ColumnConfig, ExportFormat } from '../types';
import { Eye, EyeOff, Edit3, Download, FileJson, AlertTriangle, FileSpreadsheet } from 'lucide-react';

interface ColumnManagerProps {
  columns: ColumnConfig[];
  onToggleVisibility: (id: string) => void;
  onRename: (id: string, newName: string) => void;
  onExport: (format: ExportFormat) => void;
}

const ColumnManager: React.FC<ColumnManagerProps> = ({ columns, onToggleVisibility, onRename, onExport }) => {
  const visibleCount = columns.filter(c => c.isVisible).length;
  const hasEmptySelected = columns.some(c => c.isVisible && c.currentName === 'EMPTY');

  return (
    <div className="h-full flex flex-col bg-white border-l border-slate-200 w-full md:w-96 shadow-xl z-20">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Edit3 className="w-5 h-5 text-indigo-600" />
          컬럼 관리 및 내보내기
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          총 {columns.length}개 중 <span className="text-indigo-600 font-bold">{visibleCount}</span>개 선택됨
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {columns.map((col) => (
          <div 
            key={col.id} 
            className={`
              p-3 rounded-lg border transition-all duration-200
              ${col.isVisible ? 'bg-white border-indigo-100 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60'}
            `}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 overflow-hidden">
                <button
                  onClick={() => onToggleVisibility(col.id)}
                  className={`p-1.5 rounded-md transition-colors ${col.isVisible ? 'text-indigo-600 bg-indigo-50 hover:bg-indigo-100' : 'text-slate-400 hover:bg-slate-200'}`}
                  title={col.isVisible ? "숨기기" : "보이기"}
                >
                  {col.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <span className="text-xs text-slate-400 truncate" title="원본 컬럼명">
                  원본: {col.originalName === 'EMPTY' ? '(공백)' : col.originalName}
                </span>
              </div>
              {col.isVisible && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">
                  포함됨
                </span>
              )}
            </div>

            <div className="relative">
              <input
                type="text"
                value={col.currentName}
                onChange={(e) => onRename(col.id, e.target.value)}
                disabled={!col.isVisible}
                placeholder="컬럼명 입력"
                className={`
                  w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all
                  ${col.currentName === 'EMPTY' && col.isVisible ? 'border-red-300 bg-red-50 text-red-700 placeholder-red-300' : 'border-slate-200 text-slate-700'}
                  ${!col.isVisible && 'bg-slate-100 text-slate-400 cursor-not-allowed'}
                `}
              />
              {col.currentName === 'EMPTY' && col.isVisible && (
                <div className="absolute right-2 top-2.5 text-red-500 animate-pulse" title="컬럼명을 수정해주세요">
                   <AlertTriangle className="w-4 h-4" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-slate-200 bg-slate-50">
        {hasEmptySelected && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-md flex items-start gap-2 text-xs text-red-600">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <p>이름이 'EMPTY'인 컬럼이 선택되어 있습니다. <br/>내보내기 전 이름을 수정하는 것을 권장합니다.</p>
          </div>
        )}
        
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onExport('csv')}
            disabled={visibleCount === 0}
            className="flex flex-col items-center justify-center gap-2 p-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <div className="p-2 bg-slate-100 rounded-full group-hover:bg-indigo-50 transition-colors">
              <FileSpreadsheet className="w-5 h-5 text-slate-600 group-hover:text-indigo-600" />
            </div>
            <span className="text-sm font-medium">CSV 저장</span>
          </button>

          <button
            onClick={() => onExport('json')}
            disabled={visibleCount === 0}
            className="flex flex-col items-center justify-center gap-2 p-3 bg-white border border-slate-200 rounded-xl hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <div className="p-2 bg-slate-100 rounded-full group-hover:bg-indigo-50 transition-colors">
              <FileJson className="w-5 h-5 text-slate-600 group-hover:text-indigo-600" />
            </div>
            <span className="text-sm font-medium">JSON 저장</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColumnManager;
