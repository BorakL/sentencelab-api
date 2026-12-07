import z from "zod";

/////////////// GENERATION PARAMS SCHEMAS ///////////////
export const topicGenerationInputZodSchema  = z.object({
    categoryTitle: z.string().trim().min(1),
    topicTitle: z.string().trim().min(1)
});

/////////////// AI OUTPUT SCHEMA ///////////////
export const topicGenerationOutputZodSchema  = z.object({
    summary: z.string().trim().min(1),
    explanation: z.string().trim().min(1),
    generationPrompt: z.string().trim().min(1)
});

