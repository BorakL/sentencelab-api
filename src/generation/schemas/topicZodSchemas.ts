import z from "zod";

/////////////// GENERATION PARAMS SCHEMAS ///////////////
export const topicGenerationParamsSchema = z.object({
    categoryTitle: z.string().trim().min(1),
    topicTitle: z.string().trim().min(1)
});

/////////////// AI OUTPUT SCHEMA ///////////////
export const topicAIOutputSchema = z.object({
    summary: z.string().trim().min(1),
    explanation: z.string().trim().min(1),
    generationPrompt: z.string().trim().min(1)
});

