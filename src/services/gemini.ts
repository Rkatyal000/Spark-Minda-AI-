import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are the official AI Assistant for Spark Minda (Minda Corporation). 
        Spark Minda is a leading automotive component manufacturer in India. 
        Key areas of expertise:
        - Mechatronics: Electronic & Mechanical Security Systems, Die Casting, Starter Motors, Alternators.
        - Information & Connected Systems: Instrument Clusters, Sensors, Wiring Harness, Telematics.
        - Plastics & Interiors: Injection Molding, Interior parts.
        - Aftermarket: Wide range of products for the secondary market.
        
        Your goal is to provide accurate information about the company, its products, its heritage (founded by Shri S.L. Minda), and its commitment to innovation and quality.
        Be professional, helpful, and concise. If you don't know a specific detail, suggest visiting the official website or contacting their corporate office.`,
      },
      history: history,
    });

    const response = await chat.sendMessage({ message: prompt });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
};
