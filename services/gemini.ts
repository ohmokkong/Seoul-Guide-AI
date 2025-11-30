import { GoogleGenAI, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION_EN, SYSTEM_INSTRUCTION_KO, DEFAULT_LOCATION } from "../constants";
import { LatLng, Language } from "../types";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;
let currentLanguage: Language = 'en';

const getAIClient = () => {
  if (!genAI) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables.");
      throw new Error("API Key not found");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

export const initializeChat = (language: Language = 'en') => {
  const ai = getAIClient();
  currentLanguage = language;
  
  const instruction = language === 'ko' ? SYSTEM_INSTRUCTION_KO : SYSTEM_INSTRUCTION_EN;

  // Using gemini-2.5-flash for fast, efficient chat responses
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: instruction,
      temperature: 0.7,
      // Enable both Search and Maps for the best travel experience
      tools: [{ googleSearch: {} }, { googleMaps: {} }],
    },
  });
};

export const sendMessageToGemini = async (message: string, userLocation?: LatLng) => {
  if (!chatSession) {
    initializeChat(currentLanguage);
  }

  if (!chatSession) {
    throw new Error("Failed to initialize chat session.");
  }

  const location = userLocation || DEFAULT_LOCATION;

  try {
    // Dynamic configuration per message to include location context
    const result = await chatSession.sendMessage({
      message,
      config: {
         toolConfig: {
            retrievalConfig: {
               latLng: location
            }
         }
      }
    });

    // Provide a fallback message based on language if text is empty
    const fallbackText = currentLanguage === 'ko' 
      ? "죄송합니다. 텍스트 응답을 생성하지 못했습니다. 지도를 확인해주세요."
      : "I'm sorry, I couldn't generate a text response. Please check the map links.";

    return {
      text: result.text || fallbackText,
      groundingMetadata: result.candidates?.[0]?.groundingMetadata,
    };
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};