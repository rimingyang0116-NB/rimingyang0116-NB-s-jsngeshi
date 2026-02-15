
import { GoogleGenAI, Type } from "@google/genai";
import { PaperConfig } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeRequirements(text: string): Promise<PaperConfig | null> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following academic paper formatting requirements and extract the configuration in the requested JSON format. 
    Requirements text: ${text}
    
    Translate Chinese Zihao (like 小四) to points (pt) accurately.
    Default to reasonable values if any specific setting is missing.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.OBJECT, properties: { fontName: { type: Type.STRING }, fontSize: { type: Type.NUMBER }, bold: { type: Type.BOOLEAN }, lineSpacing: { type: Type.NUMBER }, alignment: { type: Type.STRING } }, required: ["fontName", "fontSize", "bold", "lineSpacing", "alignment"] },
          h1: { type: Type.OBJECT, properties: { fontName: { type: Type.STRING }, fontSize: { type: Type.NUMBER }, bold: { type: Type.BOOLEAN }, lineSpacing: { type: Type.NUMBER }, alignment: { type: Type.STRING } }, required: ["fontName", "fontSize", "bold", "lineSpacing", "alignment"] },
          h2: { type: Type.OBJECT, properties: { fontName: { type: Type.STRING }, fontSize: { type: Type.NUMBER }, bold: { type: Type.BOOLEAN }, lineSpacing: { type: Type.NUMBER }, alignment: { type: Type.STRING } }, required: ["fontName", "fontSize", "bold", "lineSpacing", "alignment"] },
          h3: { type: Type.OBJECT, properties: { fontName: { type: Type.STRING }, fontSize: { type: Type.NUMBER }, bold: { type: Type.BOOLEAN }, lineSpacing: { type: Type.NUMBER }, alignment: { type: Type.STRING } }, required: ["fontName", "fontSize", "bold", "lineSpacing", "alignment"] },
          body: { type: Type.OBJECT, properties: { fontName: { type: Type.STRING }, fontSize: { type: Type.NUMBER }, bold: { type: Type.BOOLEAN }, lineSpacing: { type: Type.NUMBER }, alignment: { type: Type.STRING }, firstLineIndent: { type: Type.NUMBER } }, required: ["fontName", "fontSize", "bold", "lineSpacing", "alignment", "firstLineIndent"] },
          reference: { type: Type.OBJECT, properties: { fontName: { type: Type.STRING }, fontSize: { type: Type.NUMBER }, bold: { type: Type.BOOLEAN }, lineSpacing: { type: Type.NUMBER }, alignment: { type: Type.STRING } }, required: ["fontName", "fontSize", "bold", "lineSpacing", "alignment"] }
        },
        required: ["title", "h1", "h2", "h3", "body", "reference"]
      }
    }
  });

  try {
    return JSON.parse(response.text) as PaperConfig;
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return null;
  }
}
