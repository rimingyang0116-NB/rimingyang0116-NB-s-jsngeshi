
import React, { useState } from 'react';
import { PaperConfig } from '../types';
import { processAndDownload } from '../services/docProcessor';

interface FileProcessingCardProps {
  config: PaperConfig;
  onProcessRequest: (action: () => Promise<void>) => void;
  isLifetime: boolean;
}

const FileProcessingCard: React.FC<FileProcessingCardProps> = ({ config, onProcessRequest, isLifetime }) => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setStatus('idle');
    }
  };

  const performFormatting = async () => {
    if (!file) return;
    setStatus('processing');
    try {
      await processAndDownload(file, config);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error(error);
      alert('排版处理出错，请确保是有效的 .docx 文件。');
      setStatus('idle');
    }
  };

  const handleProcessClick = () => {
    if (!file) return;
    onProcessRequest(performFormatting);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-1 flex flex-col gap-1 overflow-hidden shadow-sm">
      <div className={`group relative border-2 border-dashed rounded-xl p-8 transition-all duration-500 flex flex-col items-center justify-center text-center ${file ? 'border-orange-200 bg-orange-50/30' : 'border-slate-100 hover:border-orange-300 hover:bg-slate-50'}`}>
        <input 
          type="file" 
          accept=".docx" 
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        
        {file ? (
          <div className="animate-in fade-in zoom-in duration-300">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-3 ring-1 ring-orange-100">
               <i className="fas fa-file-word text-orange-500 text-xl"></i>
            </div>
            <p className="text-[11px] font-bold text-slate-700 truncate max-w-[240px] px-4">{file.name}</p>
            <p className="text-[9px] text-orange-600 font-bold uppercase tracking-wider mt-1">文档就绪，准备修改</p>
          </div>
        ) : (
          <>
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-slate-100 group-hover:scale-110 transition-transform">
               <i className="fas fa-cloud-upload-alt text-slate-300 text-xl"></i>
            </div>
            <p className="text-[11px] font-bold text-slate-500">上传待排版文档</p>
            <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-widest mt-1">支持 .docx 格式</p>
          </>
        )}
      </div>

      <button 
        onClick={handleProcessClick}
        disabled={!file || status === 'processing'}
        className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all duration-300 ${status === 'processing' ? 'bg-slate-100 text-slate-400 cursor-wait' : status === 'success' ? 'bg-emerald-500 text-white' : !file ? 'bg-slate-50 text-slate-300 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-black active:scale-[0.98] shadow-lg shadow-slate-200'}`}
      >
        {status === 'processing' ? (
          <><i className="fas fa-circle-notch fa-spin"></i> 牛排版引擎运行中...</>
        ) : status === 'success' ? (
          <><i className="fas fa-check-circle"></i> 排版完成，正在下载</>
        ) : (
          <><i className="fas fa-bolt text-[10px] text-orange-400 mr-1"></i> {isLifetime ? '终身免费排版' : '¥2.00 立即排版'}</>
        )}
      </button>
    </div>
  );
};

export default FileProcessingCard;
