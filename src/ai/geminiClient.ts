// client fajl
import { GoogleGenAI } from "@google/genai";
import type { IAiClient } from "../types/aiTypes.js";
import { geminiConfig } from "../config/aiConfig.js";

class GeminiClient implements IAiClient {
    private ai: GoogleGenAI;

    constructor() {
        if (!geminiConfig.apiKey) {
            throw new Error("GEMINI_API_KEY is not defined.");
        }

        // Inicijalizacija koristi zvanični SDK, automatski obrađuje x-goog-api-key
        this.ai = new GoogleGenAI({ 
            apiKey: geminiConfig.apiKey,
            httpOptions: {
                retryOptions: {
                attempts: 4  // maksimalno 4 pokušaja (uključujući prvi), podrazumevano je 5
            }
    }
        });
    }

    async generateText(prompt: string): Promise<string> {
        const response = await this.ai.models.generateContent({
            model: geminiConfig.model, // npr. "gemini-2.5-flash"
            contents: prompt,
        });

        // response.text je ugrađeni getter, vraća string ili undefined
        const result = response.text?.trim();

        if (!result) {
            throw new Error("AI returned an empty response.");
        }

        return result;
    }
}

const geminiClient = new GeminiClient();
export default geminiClient;