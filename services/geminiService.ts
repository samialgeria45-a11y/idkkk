import { GoogleGenAI, Type } from "@google/genai";
import { Campaign, CreativeBrief } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCreativeSuggestions = async (campaign: Campaign): Promise<CreativeBrief | null> => {
  try {
    const modelId = "gemini-2.5-flash";
    
    const prompt = `
      Act as an expert social media strategist for the Algerian market.
      Analyze this campaign:
      Brand: ${campaign.brandName}
      Product/Title: ${campaign.title}
      Description: ${campaign.description}
      Platform: ${campaign.platform}
      Category: ${campaign.category}

      Generate a creative brief for a content creator. 
      Includes:
      1. 3 Viral Hook ideas (in Algerian dialect/Darija or French).
      2. A caption idea with hashtags.
      3. A music style or song suggestion popular in Algeria.
      4. A montage/editing tip.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hooks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 attention grabbing hooks in Darija or French"
            },
            captionIdea: { type: Type.STRING },
            musicSuggestion: { type: Type.STRING },
            montageTips: { type: Type.STRING }
          },
          required: ["hooks", "captionIdea", "musicSuggestion", "montageTips"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as CreativeBrief;

  } catch (error) {
    console.error("Gemini AI Error:", error);
    return null;
  }
};

export const detectFraudRisk = async (url: string, creatorHistory: any): Promise<number> => {
    // Simulated AI Fraud detection score (0-100)
    // Real implementation would analyze video frames and metadata
    return Math.floor(Math.random() * 20); 
}
