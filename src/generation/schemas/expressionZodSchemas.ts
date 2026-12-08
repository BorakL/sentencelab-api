import { z } from "zod";
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";
import { CEFR_LEVELS } from "../../types/sharedTypes.js";

// GENERATION PARAMS

export const expressionGenerationInputZodSchema = z.object({
    type: z.enum(EXPRESSION_TYPES),

    level: z.object({
        min: z.enum(CEFR_LEVELS),
        max: z.enum(CEFR_LEVELS)
    }),

    countPerType: z.number().int().min(1).max(50),

    customInstructions: z.string().trim().optional()
}).superRefine((data, ctx) => {
    const levels = CEFR_LEVELS;

    if (levels.indexOf(data.level.min) > levels.indexOf(data.level.max)) {
        ctx.addIssue({
            code: "custom",
            path: ["level"],
            message: "Minimum level cannot be higher than maximum level."
        });
    }
});


export const generatedExpressionMeaningZodSchema = z.object({
    meaning: z.string().trim().min(1),

    examples: z.array(
        z.string().trim().min(1)
    ).min(1).max(3)
});

export const generatedExpressionZodSchema = z.object({
    text: z.string().trim().min(1),

    description: z.string().trim().min(1),

    meanings: z.array(
        generatedExpressionMeaningZodSchema
    ).min(1)
});

export const expressionGenerationOutputZodSchema = z.array(
    generatedExpressionZodSchema
);