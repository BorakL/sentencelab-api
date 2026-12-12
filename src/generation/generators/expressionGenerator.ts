import geminiClient from "../../ai/geminiClient.js";
import { buildExpressionPrompt } from "../prompts/expressionPrompt.js";
import { expressionGenerationOutputWithoutTypeZodSchema, expressionGenerationOutputZodSchema } from "../schemas/expressionZodSchemas.js";
import type { IExpressionGenerationInput } from "../types/expressionTypes.js";

export const generateExpression = async (params: IExpressionGenerationInput) => {

    // 1. Build prompt
    const prompt = buildExpressionPrompt(params);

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
    if (params.type) {
        const validatedOutput =
            expressionGenerationOutputWithoutTypeZodSchema.parse(parsedResponse);

        return {
            ...validatedOutput,
            type: params.type
        };
    }

    return expressionGenerationOutputZodSchema.parse(parsedResponse);
};