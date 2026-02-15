
export type Alignment = 'left' | 'center' | 'right' | 'justify';

export interface StyleConfig {
  fontName: string;
  fontNameEnglish: string;
  fontSize: number; // in pt
  bold: boolean;
  italic: boolean;
  color: string;
  lineSpacing: number; // e.g., 1.5
  alignment: Alignment;
  firstLineIndent: number; // in characters
  spaceBefore: number; // in pt
  spaceAfter: number; // in pt
}

export interface PaperConfig {
  title: StyleConfig;
  h1: StyleConfig;
  h2: StyleConfig;
  h3: StyleConfig;
  body: StyleConfig;
  reference: StyleConfig;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  balance: number;
  isLifetime: boolean;
  isLoggedIn: boolean;
}

export type StyleKey = keyof PaperConfig;

export const DEFAULT_PAPER_CONFIG: PaperConfig = {
  title: {
    fontName: '黑体',
    fontNameEnglish: 'Arial',
    fontSize: 18,
    bold: true,
    italic: false,
    color: '#000000',
    lineSpacing: 1.5,
    alignment: 'center',
    firstLineIndent: 0,
    spaceBefore: 12,
    spaceAfter: 12,
  },
  h1: {
    fontName: '黑体',
    fontNameEnglish: 'Arial',
    fontSize: 15,
    bold: true,
    italic: false,
    color: '#000000',
    lineSpacing: 1.5,
    alignment: 'left',
    firstLineIndent: 0,
    spaceBefore: 10,
    spaceAfter: 10,
  },
  h2: {
    fontName: '黑体',
    fontNameEnglish: 'Arial',
    fontSize: 14,
    bold: true,
    italic: false,
    color: '#000000',
    lineSpacing: 1.5,
    alignment: 'left',
    firstLineIndent: 0,
    spaceBefore: 8,
    spaceAfter: 8,
  },
  h3: {
    fontName: '宋体',
    fontNameEnglish: 'Times New Roman',
    fontSize: 12,
    bold: true,
    italic: false,
    color: '#000000',
    lineSpacing: 1.5,
    alignment: 'left',
    firstLineIndent: 0,
    spaceBefore: 6,
    spaceAfter: 6,
  },
  body: {
    fontName: '宋体',
    fontNameEnglish: 'Times New Roman',
    fontSize: 12,
    bold: false,
    italic: false,
    color: '#000000',
    lineSpacing: 1.5,
    alignment: 'justify',
    firstLineIndent: 2,
    spaceBefore: 0,
    spaceAfter: 0,
  },
  reference: {
    fontName: '宋体',
    fontNameEnglish: 'Times New Roman',
    fontSize: 10.5,
    bold: false,
    italic: false,
    color: '#000000',
    lineSpacing: 1.2,
    alignment: 'left',
    firstLineIndent: 0,
    spaceBefore: 0,
    spaceAfter: 0,
  }
};
