import geminiClient from "../../ai/geminiClient.js";
import type { IRawSentenceGenerationParams } from "../types/rawSentenceTypes.js";
import { buildRawSentencePrompt } from "../prompts/rawSentencePrompt.js";
import { rawSentenceGenerationOutputZodSchema } from "../schemas/rawSentenceZodSchemas.js";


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
    const validatedResponse = rawSentenceGenerationOutputZodSchema.parse(parsedResponse);

    // 5. Return generated topic data
    return {
        data: validatedResponse,
        metadata: {...params}
    };
};