
import React, { useState } from 'react';
import { PaperConfig, StyleKey, StyleConfig, Alignment } from '../types';
import { FONT_OPTIONS, ZIHAO_MAP, REVERSE_ZIHAO_MAP } from '../constants';

interface EditorPanelProps {
  config: PaperConfig;
  updateStyle: (key: StyleKey, newStyle: Partial<StyleConfig>) => void;
}

const EditorPanel: React.FC<EditorPanelProps> = ({ config, updateStyle }) => {
  const [activeSection, setActiveSection] = useState<StyleKey>('body');

  const sections: { key: StyleKey; label: string; icon: string }[] = [
    { key: 'title', label: '大标题', icon: 'fa-heading' },
    { key: 'h1', label: '一级标题', icon: 'fa-align-left' },
    { key: 'h2', label: '二级标题', icon: 'fa-align-left' },
    { key: 'body', label: '论文正文', icon: 'fa-paragraph' },
    { key: 'reference', label: '参考文献', icon: 'fa-list' },
  ];

  const currentStyle = config[activeSection];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      updateStyle(activeSection, { [name]: (e.target as HTMLInputElement).checked });
    } else if (type === 'number' || name === 'fontSize' || name === 'lineSpacing' || name === 'firstLineIndent' || name === 'spaceBefore' || name === 'spaceAfter') {
      updateStyle(activeSection, { [name]: parseFloat(value) });
    } else {
      updateStyle(activeSection, { [name]: value });
    }
  };

  return (
    <div className="bg-slate-50/50 rounded-2xl border border-slate-200 overflow-hidden">
      {/* Selector Tabs */}
      <div className="grid grid-cols-5 p-1 bg-slate-200/40 gap-1 border-b border-slate-200">
        {sections.map(s => (
          <button
            key={s.key}
            onClick={() => setActiveSection(s.key)}
            className={`py-2 rounded-lg flex flex-col items-center justify-center transition-all ${activeSection === s.key ? 'bg-white text-orange-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <i className={`fas ${s.icon} text-[10px]`}></i>
            <span className="text-[8px] font-bold mt-1 tracking-tighter uppercase">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="p-5 space-y-5">
        {/* Font Group */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider ml-1">中文字体</label>
              <select 
                name="fontName"
                value={currentStyle.fontName}
                onChange={handleChange}
                className="w-full h-9 px-3 text-[11px] font-medium bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-100 outline-none"
              >
                {FONT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider ml-1">西文字体</label>
              <select 
                name="fontNameEnglish"
                value={currentStyle.fontNameEnglish}
                onChange={handleChange}
                className="w-full h-9 px-3 text-[11px] font-medium bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-100 outline-none"
              >
                {FONT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Size & Weight */}
        <div className="flex items-end gap-3">
          <div className="flex-1 space-y-1.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider ml-1">字号 (pt)</label>
            <div className="relative">
              <input 
                type="number" 
                name="fontSize"
                step="0.5"
                value={currentStyle.fontSize}
                onChange={handleChange}
                className="w-full h-9 pl-3 pr-10 text-[11px] font-bold bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-100 outline-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-slate-300">PT</span>
            </div>
          </div>
          <div className="flex-1 space-y-1.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider ml-1">标准字号转换</label>
            <select 
              value={REVERSE_ZIHAO_MAP[currentStyle.fontSize] || ''}
              onChange={(e) => updateStyle(activeSection, { fontSize: ZIHAO_MAP[e.target.value] })}
              className="w-full h-9 px-3 text-[11px] font-medium bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-100 outline-none"
            >
              <option value="">手动设置</option>
              {Object.keys(ZIHAO_MAP).map(z => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button 
              onClick={() => updateStyle(activeSection, { bold: !currentStyle.bold })}
              className={`w-7 h-7 rounded-lg text-xs transition-all ${currentStyle.bold ? 'bg-white text-orange-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <i className="fas fa-bold"></i>
            </button>
            <button 
              onClick={() => updateStyle(activeSection, { italic: !currentStyle.italic })}
              className={`w-7 h-7 rounded-lg text-xs transition-all ${currentStyle.italic ? 'bg-white text-orange-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <i className="fas fa-italic"></i>
            </button>
          </div>
        </div>

        {/* Alignment & Paragraphing */}
        <div className="space-y-4 pt-2 border-t border-slate-100">
           <div className="flex items-center justify-between">
              <div className="flex gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                {(['left', 'center', 'right', 'justify'] as Alignment[]).map(align => (
                    <button
                        key={align}
                        onClick={() => updateStyle(activeSection, { alignment: align })}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all ${currentStyle.alignment === align ? 'bg-white text-orange-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <i className={`fas fa-align-${align} text-[10px]`}></i>
                    </button>
                ))}
              </div>
              <div className="flex flex-col items-end">
                  <label className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mb-1">首行缩进 (字符)</label>
                  <input 
                    type="number" 
                    name="firstLineIndent"
                    step="0.5"
                    value={currentStyle.firstLineIndent}
                    onChange={handleChange}
                    className="w-16 h-8 text-center text-[11px] font-bold bg-white border border-slate-200 rounded-lg outline-none"
                  />
              </div>
           </div>

           <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest ml-1">行间距</label>
                <input type="number" name="lineSpacing" step="0.1" value={currentStyle.lineSpacing} onChange={handleChange} className="w-full h-8 px-2 text-center text-[10px] bg-white border border-slate-200 rounded-lg" />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest ml-1">段前(pt)</label>
                <input type="number" name="spaceBefore" value={currentStyle.spaceBefore} onChange={handleChange} className="w-full h-8 px-2 text-center text-[10px] bg-white border border-slate-200 rounded-lg" />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest ml-1">段后(pt)</label>
                <input type="number" name="spaceAfter" value={currentStyle.spaceAfter} onChange={handleChange} className="w-full h-8 px-2 text-center text-[10px] bg-white border border-slate-200 rounded-lg" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPanel;
