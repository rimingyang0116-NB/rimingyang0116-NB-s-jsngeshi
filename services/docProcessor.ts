
import * as mammoth from "mammoth";
import { Document, Paragraph, TextRun, AlignmentType, HeadingLevel, Packer } from "docx";
import FileSaver from "file-saver";
import { PaperConfig, StyleConfig } from "../types";

export async function processAndDownload(file: File, config: PaperConfig) {
  const arrayBuffer = await file.arrayBuffer();
  
  // 1. Extract raw paragraphs and basic structure using mammoth
  const result = await mammoth.extractRawText({ arrayBuffer });
  const lines = result.value.split('\n').filter(line => line.trim().length > 0);

  // 2. Map configuration styles to docx AlignmentType
  const getAlignment = (align: string) => {
    switch (align) {
      case 'center': return AlignmentType.CENTER;
      case 'right': return AlignmentType.RIGHT;
      case 'justify': return AlignmentType.JUSTIFIED;
      default: return AlignmentType.LEFT;
    }
  };

  // 3. Helper to create a formatted paragraph
  const createFormattedPara = (text: string, style: StyleConfig, isHeading = false, level?: number) => {
    return new Paragraph({
      alignment: getAlignment(style.alignment),
      spacing: {
        line: style.lineSpacing * 240, // docx uses 240ths of a line for spacing
        before: style.spaceBefore * 20, // points to twentieths
        after: style.spaceAfter * 20,
      },
      indent: {
        firstLine: style.firstLineIndent > 0 ? (style.fontSize * style.firstLineIndent * 20) : 0,
      },
      heading: isHeading ? (level === 1 ? HeadingLevel.HEADING_1 : level === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3) : undefined,
      children: [
        new TextRun({
          text,
          font: {
            ascii: style.fontNameEnglish,
            eastAsia: style.fontName,
          },
          size: style.fontSize * 2, // docx uses half-points
          bold: style.bold,
          italics: style.italic,
        }),
      ],
    });
  };

  // 4. Simple heuristic to identify headings from raw text
  const docChildren: Paragraph[] = [];
  let isReferenceSection = false;

  lines.forEach((line, index) => {
    const text = line.trim();
    
    if (index === 0 && text.length < 100) {
      docChildren.push(createFormattedPara(text, config.title));
    } else if (/^\d+\.?\s/.test(text) && text.length < 60) {
        docChildren.push(createFormattedPara(text, config.h1, true, 1));
    } else if (/^\d+\.\d+\.?\s/.test(text) && text.length < 60) {
        docChildren.push(createFormattedPara(text, config.h2, true, 2));
    } else if (text.includes('参考文献') || text.toLowerCase().includes('references')) {
        docChildren.push(createFormattedPara(text, config.h1, true, 1));
        isReferenceSection = true;
    } else if (isReferenceSection) {
        docChildren.push(createFormattedPara(text, config.reference));
    } else {
        docChildren.push(createFormattedPara(text, config.body));
    }
  });

  // 5. Generate and Download
  const doc = new Document({
    sections: [{
      properties: {},
      children: docChildren,
    }],
  });

  const blob = await Packer.toBlob(doc);
  
  // Handle different potential export styles of file-saver from esm.sh
  const saveAs = typeof FileSaver === 'function' ? FileSaver : (FileSaver as any).saveAs;
  if (saveAs) {
    saveAs(blob, `Formatted_${file.name}`);
  } else {
    // Fallback if file-saver fails completely
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Formatted_${file.name}`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
