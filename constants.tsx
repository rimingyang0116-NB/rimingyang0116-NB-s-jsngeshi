
export const ZIHAO_MAP: Record<string, number> = {
  '初号': 42,
  '小初': 36,
  '一号': 26,
  '小一': 24,
  '二号': 22,
  '小二': 18,
  '三号': 16,
  '小三': 15,
  '四号': 14,
  '小四': 12,
  '五号': 10.5,
  '小五': 9,
  '六号': 7.5,
  '小六': 6.5,
};

export const REVERSE_ZIHAO_MAP = Object.fromEntries(
  Object.entries(ZIHAO_MAP).map(([k, v]) => [v, k])
);

export const FONT_OPTIONS = [
  '宋体', '黑体', '楷体', '仿宋', '微软雅黑', 'Times New Roman', 'Arial', 'Courier New', 'Georgia'
];
