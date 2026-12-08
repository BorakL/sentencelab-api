
import { z } from "zod";
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";


/////////////// SUBSCHEMAS ///////////////

export const expressionTranslationZodSchema = z.object({
    text: z.string(),
    type: z.string(),
    meaning: z.string()
});


/////////////// MAIN SCHEMA ///////////////

export const expressionZodSchema = z.object({
    text: z.string(),
    normalizedText: z.string().optional(),
    type: z.enum(EXPRESSION_TYPES),
    meaning: z.string(),
    slug: z.string().optional(),
    translations: z.record(
        z.string(),
        expressionTranslationZodSchema
    ).default({})
});