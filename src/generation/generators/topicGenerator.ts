import type {  } from "../../models/topic/topicTypes.js";
import geminiClient from "../../ai/geminiClient.js";
import { buildTopicPrompt } from "../prompts/topicPrompt.js";
import { topicGenerationOutputZodSchema } from "../schemas/topicZodSchemas.js";
import type { ITopicGenerationInput } from "../types/topicTypes.js";



export const generateTopic = async (params: ITopicGenerationInput) => {

    // 1. Build prompt
    const prompt = buildTopicPrompt(params);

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
    const validatedResponse = topicGenerationOutputZodSchema.parse(parsedResponse);

    // 5. Return generated topic data
    return {
        summary: validatedResponse.summary,
        explanation: validatedResponse.explanation,
        generationPrompt: validatedResponse.generationPrompt,
        translations: {}
    };
};