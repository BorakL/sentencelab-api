/////////////// RAW EXPRESSIONS INPUT SCHEMA ///////////////

import z from "zod";
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";
import { ENGLISH_LETTERS } from "../../types/sharedTypes.js";

export const rawExpressionGenerationInputZodSchema = z.object({
    type: z.enum(EXPRESSION_TYPES),
    letter: z.enum(ENGLISH_LETTERS),
    maxCount: z.number().max(30),
    customInstructions: z.string().optional()
});


/////////////// RAW EXPRESSIONS OUTPUT SCHEMA ///////////////

export const rawExpressionGenerationOutputZodSchema = z.object({
    rawExpressions: z.array(
        z.object({text: z.string().trim().min(1)})
    )
});