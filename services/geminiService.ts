
import { GoogleGenAI } from "@google/genai";
import type { Message } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the API_KEY is always available.
  console.warn("API_KEY is not set. Gemini features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getSmartReply = async (messages: Message[]): Promise<string> => {
  if (!API_KEY) return "API Key not configured.";
  
  const conversationHistory = messages.map(m => `${m.senderId === 'me' ? 'Me' : 'Friend'}: ${m.text}`).join('\n');
  const lastMessage = messages[messages.length - 1]?.text;

  if (!lastMessage) return "";

  const prompt = `
    You are a helpful assistant suggesting replies for a chat app like WhatsApp.
    Based on the following conversation history, suggest a short, casual reply to the last message.
    Keep the reply to one sentence. Do not add any prefixes like "Reply:".

    Conversation History:
    ${conversationHistory}

    Suggest a reply to this last message: "${lastMessage}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching smart reply:", error);
    return "Could not suggest a reply.";
  }
};
