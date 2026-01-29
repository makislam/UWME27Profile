import { GoogleGenAI } from "@google/genai";
import { DATA_CONTEXT_SUMMARY } from '../data/mockData';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProfileResponse = async (userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: DATA_CONTEXT_SUMMARY,
        thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for faster, simpler Q&A
      },
    });

    return response.text || "I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the neural network. Please try again later.";
  }
};