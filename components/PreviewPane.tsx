
import React from 'react';
import { PaperConfig, StyleConfig, Alignment } from '../types';

interface PreviewPaneProps {
  config: PaperConfig;
}

const PreviewPane: React.FC<PreviewPaneProps> = ({ config }) => {
  const getStyle = (s: StyleConfig): React.CSSProperties => {
    const alignmentMap: Record<Alignment, string> = {
      left: 'left',
      center: 'center',
      right: 'right',
      justify: 'justify',
    };

    return {
      fontFamily: `'${s.fontName}', '${s.fontNameEnglish}', sans-serif`,
      fontSize: `${s.fontSize}pt`,
      fontWeight: s.bold ? '700' : '400',
      fontStyle: s.italic ? 'italic' : 'normal',
      textAlign: alignmentMap[s.alignment] as any,
      lineHeight: s.lineSpacing,
      textIndent: `${s.firstLineIndent}em`,
      marginTop: `${s.spaceBefore}pt`,
      marginBottom: `${s.spaceAfter}pt`,
      color: '#1e293b',
      wordBreak: 'break-word',
    };
  };

  return (
    <div className="bg-white mx-auto p-[1.5in] w-full max-w-[8.5in] min-h-[11in] paper-shadow relative ring-1 ring-slate-100 transition-all duration-700 animate-in fade-in slide-in-from-bottom-8">
      {/* Simulation of a real document content */}
      <div style={getStyle(config.title)} className="mb-12">
        Artificial Intelligence in Academic Automation: Modern Trends and Practical Solutions
      </div>

      <div style={getStyle(config.h1)}>
        1. Introduction
      </div>
      <div style={getStyle(config.body)}>
        Academic writing requires meticulous attention to formatting standards defined by individual institutions. While the core content remains primary, the structural aesthetics—spanning typography, paragraph indentation, and hierarchical heading systems—serve as a gateway to professional validation. Modern tools like DocuFlow bridge the gap between creative research and mechanical formatting by leveraging automation frameworks.
      </div>

      <div style={getStyle(config.h2)}>
        1.1 Background of Automation
      </div>
      <div style={getStyle(config.body)}>
        Early document processing systems relied on hardcoded templates, which often failed to adapt to varying specificities. Today, the integration of Python's robust library ecosystem, specifically <i>python-docx</i>, allows for dynamic manipulation of OOXML structures. This empowers students to focus purely on the narrative arc while maintaining perfect compliance with university regulations.
      </div>

      <div className="mt-16 pt-8 border-t border-slate-100">
        <div style={getStyle(config.h1)}>References</div>
        <div style={getStyle(config.reference)} className="mt-4">
          [1] Kronos, A. (2024). <i>Automation Experts: A Practical Guide to DocuFlow</i>. Tech Press.
        </div>
        <div style={getStyle(config.reference)}>
          [2] Smith, J., & Doe, E. (2023). "Typography in Academic Publishing." <i>Journal of Digital Humanities</i>, 14(2), 45-67.
        </div>
      </div>

      <div className="absolute top-12 left-12 opacity-[0.03] select-none pointer-events-none">
         <div className="text-8xl font-black -rotate-12 uppercase tracking-tighter">Draft Preview</div>
      </div>
    </div>
  );
};

export default PreviewPane;
