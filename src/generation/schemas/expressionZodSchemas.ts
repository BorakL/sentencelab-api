import { z } from "zod";
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";
import { CEFR_LEVELS } from "../../types/sharedTypes.js";

/////////////// EXPRESSIONS INPUT SCHEMA ///////////////
export const expressionGenerationInputZodSchema = z.object({
    text: z.string().trim().min(1, "Expression text is required."),
    type: z.enum(EXPRESSION_TYPES).optional()
})


/////////////// EXPRESSIONS OUTPUT SCHEMA ///////////////
export const expressionMeaningOutputZodSchema = z.object({
    meaning: z.string().trim().min(1),
    example: z.string().trim().min(1),
    imagePrompt: z.string().trim().nullable()
});

export const expressionGenerationOutputZodSchema = z.object({
    type: z.enum(EXPRESSION_TYPES),
    level: z.enum(CEFR_LEVELS),
    meanings: z.array(expressionMeaningOutputZodSchema).min(1)
});

export const expressionGenerationOutputWithoutTypeZodSchema = z.object({
    level: z.enum(CEFR_LEVELS),
    meanings: z.array(expressionMeaningOutputZodSchema).min(1)
});