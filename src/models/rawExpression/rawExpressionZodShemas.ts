import z from "zod"
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js"
import { ENGLISH_LETTERS } from "../../types/sharedTypes.js"

export const rawExpressionItemZodSchema = z.object({
    text: z.string().trim().min(1),
    processed: z.boolean()
})

export const rawExpressionZodSchema = z.object({
    type: z.enum(EXPRESSION_TYPES),
    letter: z.enum(ENGLISH_LETTERS),
    rawExpressions: z.array(rawExpressionItemZodSchema)
})

/////////////// PARAMS SCHEMAS ///////////////

export const rawExpressionCreateInputZodSchema = z.object({
    type: z.enum(EXPRESSION_TYPES),
    letter: z.enum(ENGLISH_LETTERS),
    maxCount: z.number().max(30),
    customInstructions: z.string().optional()
});



/////////////// QUERY SCHEMA ///////////////
export const rawExpressionQueryZodSchema = z.object({
    type: z.enum(EXPRESSION_TYPES),
    letter: z.enum(ENGLISH_LETTERS)
})