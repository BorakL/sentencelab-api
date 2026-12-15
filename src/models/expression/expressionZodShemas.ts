
import { z } from "zod";
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";
import { CEFR_LEVELS } from "../../types/sharedTypes.js";


/////////////// SUBSCHEMAS ///////////////

export const expressionTranslationZodSchema = z.object({
    text: z.string(),
    type: z.string(),
    meaning: z.string()
});

export const expressionMeaningZodSchema = z.object({
    meaning: z.string().trim().min(1),
    example: z.string().trim().min(1),
    imagePrompt: z.string().trim().nullable().default(null),
    imageId: z.string().nullable().default(null)
});


/////////////// MAIN SCHEMA ///////////////

export const expressionZodSchema = z.object({
    text: z.string(),
    normalizedText: z.string().optional(),
    type: z.enum(EXPRESSION_TYPES),
    meanings: z.array(expressionMeaningZodSchema),
    slug: z.string().optional(),
    translations: z.record(
        z.string(),
        expressionTranslationZodSchema
    ).default({})
});


/////////////// PARAMS SCHEMAS ///////////////

export const expressionCreateInputZodSchema = z.object({
    text: z.string(),
    type: z.enum(EXPRESSION_TYPES).optional()
})


/////////////// QUERY ///////////////
export const expressionQueryZodSchema = z.object({
    page: z.coerce.number()
        .int()
        .positive()
        .default(1),
    limit: z.coerce.number()
        .int()
        .positive()
        .default(10),
    type: z.string()
        .transform(v=>v.toLowerCase())
        .pipe(z.enum(EXPRESSION_TYPES))
        .optional(),
    level: z.string()
        .transform(v=>v.toLowerCase())
        .pipe(z.enum(CEFR_LEVELS))
        .optional(),
    text: z.string()
        .transform(v=>v.toLowerCase())
        .optional()
});