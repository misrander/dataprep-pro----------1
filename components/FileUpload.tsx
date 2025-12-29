import React, { useCallback } from 'react';
import { Upload, FileType, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onFileLoaded: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileLoaded }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileLoaded(e.target.files[0]);
    }
  };

  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileLoaded(e.dataTransfer.files[0]);
    }
  }, [onFileLoaded]);

  return (
    <div 
      className={`
        flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-12
        border-2 border-dashed rounded-2xl transition-all duration-300
        ${isDragging ? 'border-indigo-500 bg-indigo-50 scale-105' : 'border-slate-300 bg-white hover:border-indigo-400 hover:bg-slate-50'}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="bg-indigo-100 p-4 rounded-full mb-6">
        <Upload className="w-10 h-10 text-indigo-600" />
      </div>
      
      <h3 className="text-2xl font-bold text-slate-800 mb-2">데이터 파일 업로드</h3>
      <p className="text-slate-500 mb-8 text-center max-w-md">
        여기로 파일을 드래그하거나 아래 버튼을 클릭하여<br/>
        CSV 또는 Excel (.xlsx) 파일을 업로드하세요.
      </p>
      
      <label className="relative">
        <input 
          type="file" 
          accept=".csv, .xlsx, .xls" 
          className="hidden" 
          onChange={handleFileChange}
        />
        <span className="
          cursor-pointer px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg 
          shadow-lg hover:bg-indigo-700 transition-colors transform active:scale-95
          flex items-center gap-2
        ">
          <FileType className="w-5 h-5" />
          파일 선택하기
        </span>
      </label>

      <div className="mt-8 flex items-center gap-2 text-sm text-slate-400 bg-slate-100 px-4 py-2 rounded-lg">
        <AlertCircle className="w-4 h-4" />
        <span>개인정보가 포함된 민감한 데이터는 주의해주세요.</span>
      </div>
    </div>
  );
};

export default FileUpload;
