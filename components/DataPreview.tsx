import React from 'react';
import { ColumnConfig } from '../types';

interface DataPreviewProps {
  headers: string[]; // Original headers (indexed)
  rows: any[][];
  columns: ColumnConfig[];
}

const DataPreview: React.FC<DataPreviewProps> = ({ rows, columns }) => {
  const visibleColumns = columns.filter(col => col.isVisible);

  if (visibleColumns.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50 border rounded-lg m-4 p-10">
        <p>선택된 컬럼이 없습니다.</p>
        <p className="text-sm mt-2">우측 패널에서 컬럼을 활성화해주세요.</p>
      </div>
    );
  }

  // Preview limit to keep DOM light
  const PREVIEW_LIMIT = 100;
  const displayRows = rows.slice(0, PREVIEW_LIMIT);

  return (
    <div className="flex-1 overflow-auto bg-white border border-slate-200 rounded-lg shadow-sm">
      <table className="w-full border-collapse text-sm text-left whitespace-nowrap">
        <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm">
          <tr>
            <th className="p-4 border-b border-r border-slate-200 w-16 text-center font-medium text-slate-500">
              #
            </th>
            {visibleColumns.map((col) => (
              <th key={col.id} className="p-4 border-b border-slate-200 font-semibold text-slate-700 min-w-[150px]">
                <div className="flex flex-col gap-1">
                  <span className={`${col.currentName === 'EMPTY' ? 'text-red-500' : 'text-indigo-600'}`}>
                    {col.currentName}
                  </span>
                  {col.currentName !== col.originalName && (
                    <span className="text-xs text-slate-400 font-normal">
                      (원본: {col.originalName === 'EMPTY' ? '공백' : col.originalName})
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {displayRows.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0">
              <td className="p-3 text-center text-slate-400 border-r border-slate-100 text-xs">
                {rowIndex + 1}
              </td>
              {visibleColumns.map((col) => {
                const originalIndex = parseInt(col.id);
                const cellValue = row[originalIndex];
                return (
                  <td key={`${rowIndex}-${col.id}`} className="p-3 text-slate-700 max-w-xs truncate" title={String(cellValue)}>
                    {cellValue !== undefined && cellValue !== null ? String(cellValue) : ''}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > PREVIEW_LIMIT && (
        <div className="p-4 text-center text-xs text-slate-500 bg-slate-50 border-t">
          미리보기는 {PREVIEW_LIMIT}행까지만 표시됩니다. (전체 {rows.length}행)
        </div>
      )}
    </div>
  );
};

export default DataPreview;
