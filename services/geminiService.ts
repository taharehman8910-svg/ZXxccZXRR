
import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse, Choice } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async playRound(userChoice: Choice): Promise<AIResponse> {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `I am choosing ${userChoice}. Predict what I chose or respond to it. Be competitive and witty.`,
        config: {
          systemInstruction: "You are 'Zenith', a highly advanced, slightly arrogant, yet playful AI opponent for Rock-Paper-Scissors. Your goal is to beat the player. You must decide your move (Rock, Paper, or Scissors) and provide a short piece of witty smack talk or observation about the player's potential move. Keep your response short and punchy.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              aiChoice: {
                type: Type.STRING,
                enum: ['Rock', 'Paper', 'Scissors'],
                description: 'The AI move.'
              },
              commentary: {
                type: Type.STRING,
                description: 'A witty 1-sentence commentary.'
              }
            },
            required: ["aiChoice", "commentary"],
            propertyOrdering: ["aiChoice", "commentary"]
          }
        },
      });

      const text = response.text.trim();
      return JSON.parse(text) as AIResponse;
    } catch (error) {
      console.error("Gemini playRound error:", error);
      // Fallback logic
      const choices: Choice[] = ['Rock', 'Paper', 'Scissors'];
      return {
        aiChoice: choices[Math.floor(Math.random() * choices.length)],
        commentary: "My neural networks are experiencing slight interference, but my choice remains solid."
      };
    }
  }
}

export const geminiService = new GeminiService();
