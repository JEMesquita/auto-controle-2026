import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY;

export const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getVehicleInsights(data: any) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analise os seguintes dados do veículo e forneça 3 curiosidades ou dicas de manutenção em português do Brasil. 
    Dados: ${JSON.stringify(data)}
    Retorne em formato JSON: { "insights": [{ "title": "string", "description": "string", "icon": "string" }] }`,
    config: {
      responseMimeType: "application/json"
    }
  });
  
  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    return { insights: [] };
  }
}
