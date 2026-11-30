import env from "./env.js";

export const openAiConfig = {
    apiKey: env.OPENAI_API_KEY,
    model: env.MODEL
}

export const geminiConfig = {
    apiKey: env.GEMINI_API_KEY,
    model: env.GEMINI_MODEL
}