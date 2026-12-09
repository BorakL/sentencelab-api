import { z } from "zod";
import { CEFR_LEVELS } from "../../types/sharedTypes.js";
import { SENTENCE_COMPLEXITY, SENTENCE_TYPES } from "../../types/grammarTypes.js";

/////////////// SUBSCHEMAS ///////////////

export const rawSentenceTopicZodSchema = z.object({
    title: z.string().trim().min(1),
    generationPrompt: z.string().trim().optional()
});

export const levelRangeZodSchema = z.object({
    min: z.enum(CEFR_LEVELS),
    max: z.enum(CEFR_LEVELS)
}).refine(
    data => CEFR_LEVELS.indexOf(data.min) <= CEFR_LEVELS.indexOf(data.max),
    {
        message: "Minimum level cannot be higher than maximum level",
        path: ["max"]
    }
);


/////////////// RAW SENTENCE INPUT SCHEMA ///////////////

export const rawSentenceGenerationParamsZodSchema = z.object({
    type: z.enum(SENTENCE_TYPES),
    topic: rawSentenceTopicZodSchema,
    level: levelRangeZodSchema,
    sentenceComplexities: z
        .array(z.enum(SENTENCE_COMPLEXITY))
        .min(1)
        .refine(
            values => new Set(values).size === values.length,
            "Duplicate sentence complexities are not allowed"
        ),
    count: z.number().int().positive(),
    customInstructions: z.string().trim().optional()
});


/////////////// RAW SENTENCE OUTPUT SCHEMA ///////////////

export const rawSentenceGenerationOutputZodSchema = z.object({
    sentences: z.array(
        z.string().trim().min(1)
    ).min(1)
});