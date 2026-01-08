import React, { useRef, useState, DragEvent } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface FileUploadProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ selectedFile, onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      onFileSelect(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      alert("请上传图片文件 (Please upload an image file)");
    }
  };

  const handleClear = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    onFileSelect(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full group">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      
      {!selectedFile ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          className={`
            relative overflow-hidden rounded-2xl border border-dashed transition-all duration-300 cursor-pointer h-32 flex flex-col items-center justify-center
            ${isDragging 
              ? 'border-apple-blue bg-blue-50/50 scale-[1.01]' 
              : 'border-gray-300 bg-white/50 hover:bg-white hover:border-gray-400'
            }
          `}
        >
          <div className="flex flex-col items-center gap-2 z-10">
            <div className={`p-2 rounded-full transition-colors ${isDragging ? 'bg-blue-100 text-apple-blue' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>
              <Upload size={20} />
            </div>
            <div className="text-center">
              <p className={`text-sm font-medium transition-colors ${isDragging ? 'text-apple-blue' : 'text-gray-600'}`}>
                {isDragging ? "Drop image here" : "Upload Image"}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Drag & drop or click</p>
            </div>
          </div>
        </div>
      ) : (
        <div 
          className={`
            relative rounded-2xl overflow-hidden shadow-apple transition-all duration-300 h-32 group
            ${isDragging ? 'ring-2 ring-apple-blue' : ''}
          `}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          {/* Background Blur Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center blur-xl opacity-50 scale-110"
            style={{ backgroundImage: `url(${previewUrl})` }}
          />
          
          <div className="absolute inset-0 bg-white/60 backdrop-blur-md" />

          {/* Content */}
          <div className="relative h-full flex items-center p-4 gap-4 z-10">
            <div className="h-20 w-20 rounded-lg overflow-hidden shadow-sm shrink-0 bg-white">
              <img src={previewUrl!} alt="Preview" className="h-full w-full object-cover" />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{selectedFile.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{(selectedFile.size / 1024).toFixed(1)} KB</p>
              <div className="mt-2 inline-flex items-center px-2 py-1 rounded-md bg-white/50 border border-gray-200 text-[10px] font-medium text-gray-500">
                {isDragging ? "Drop to replace" : "Image analyzed"}
              </div>
            </div>

            <button 
              onClick={handleClear}
              className="p-2 rounded-full bg-gray-200/50 hover:bg-gray-200 text-gray-500 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};