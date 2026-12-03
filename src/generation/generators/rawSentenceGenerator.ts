import geminiClient from "../../ai/geminiClient.js";
import type { IRawSentenceGenerationParams } from "../types/rawSentenceTypes.js";
import { buildRawSentencePrompt } from "../prompts/rawSentencePrompt.js";
import { rawSentenceAIOutputZodSchema } from "../schemas/sentenceGenerationZodSchemas.js";


export const generateRawSentence = async (params: IRawSentenceGenerationParams) => {

    // 1. Build prompt
    const prompt = buildRawSentencePrompt(params);

    // 2. Generate AI response
    const response = await geminiClient.generateText(prompt);

    // 3. Parse JSON response
    let parsedResponse: unknown;

    try {
        parsedResponse = JSON.parse(response);
    } catch {
        throw new Error("AI returned an invalid JSON response.");
    }

    // 4. Validate AI response
    const validatedResponse = rawSentenceAIOutputZodSchema.parse(parsedResponse);

    // 5. Return generated topic data
    return {
        data: validatedResponse,
        metadata: {...params}
    };
};