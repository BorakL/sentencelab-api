import { z } from "zod";
import type { ITopicGenerationParams } from "../../models/topic/topicTypes.js";
import geminiClient from "../../ai/geminiClient.js";
import { buildTopicPrompt } from "../prompts/topicPrompt.js";


/////////////// AI RESPONSE SCHEMA ///////////////

const topicGenerationResponseSchema = z.object({
    summary: z.string().trim().min(1),
    explanation: z.string().trim().min(1),
    generationPrompt: z.string().trim().min(1)
});


/////////////// GENERATOR ///////////////

export const generateTopic = async (params: ITopicGenerationParams) => {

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
    const validatedResponse = topicGenerationResponseSchema.parse(parsedResponse);

    // 5. Return generated topic data
    return {
        title: params.topicTitle,
        summary: validatedResponse.summary,
        explanation: validatedResponse.explanation,
        generationPrompt: validatedResponse.generationPrompt,
        translations: {}
    };
};