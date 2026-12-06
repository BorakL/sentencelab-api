import { z } from "zod";
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";
import { CEFR_LEVELS } from "../../types/sharedTypes.js";
import { expressionCreateParamsZodSchema } from "../../models/expression/expressionZodShemas.js";

// GENERATION PARAMS

export const expressionGenerationParamsZodSchema = z.object({
    types: z.array(z.enum(EXPRESSION_TYPES)).min(1),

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


// AI OUTPUT

export const expressionAIOutputItemZodSchema =
    expressionCreateParamsZodSchema.omit({
        translations: true
    });

export const expressionAIOutputZodSchema = z.array(
    expressionAIOutputItemZodSchema
);