import geminiClient from "../../ai/geminiClient.js";
import { buildRawExpressionPrompt } from "../prompts/rawExpressionPrompt.js";
import { rawExpressionGenerationOutputZodSchema } from "../schemas/rawExpressionZodSchemas.js";
import type { IRawExpressionGenerationInput } from "../types/rawExpressionType.js";

export const generateRawExpression = async (params: IRawExpressionGenerationInput) => {

    // 1. Build prompt
    const prompt = buildRawExpressionPrompt(params);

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
    const validatedResponse = rawExpressionGenerationOutputZodSchema.parse(parsedResponse);

    // 5. Return generated topic data
    return {
        data: validatedResponse,
        metadata: {...params}
    };
};