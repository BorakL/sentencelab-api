import { z } from "zod";

// Examples
export const examplesZodSchema = z.object({
    examples: z.array(z.string()).min(1)
});


// Learning tips
export const learningTipZodSchema = z.object({
    title: z.string().optional(),
    tip: z.string(),
    correct: z.string().optional(),
    wrong: z.string().optional()
});

export const learningTipsZodSchema = z.object({
    learningTips: z.array(learningTipZodSchema).min(1)
});


// Stages
export const stageZodSchema = z.object({
    label: z.string(),
    value: z.string()
});

export const stagesZodSchema = z.object({
    stages: z.array(stageZodSchema).min(1),
    examples: z.array(z.string()).min(1)
});


// How to form
export const structurePartZodSchema = z.object({
    label: z.string(),
    value: z.union([
        z.string(),
        z.array(z.string())
    ])
});

export const sentenceStructureZodSchema = z.object({
    parts: z.array(structurePartZodSchema).min(1),
    examples: z.array(z.string()).min(1)
});

export const howToFormZodSchema = z.object({
    affirmative: z.array(sentenceStructureZodSchema).optional(),
    negative: z.array(sentenceStructureZodSchema).optional(),
    interrogative: z.array(sentenceStructureZodSchema).optional()
});


// Uses
export const useZodSchema = z.object({
    title: z.string(),
    description: z.string(),
    examples: z.array(z.string()).min(1)
});

export const usesZodSchema = z.object({
    uses: z.array(useZodSchema).min(1)
});


// Formation
export const formationZodSchema = z.object({
    rule: z.string(),
    examples: z.array(z.string()).min(1)
});


// Types
export const typeZodSchema = z.object({
    title: z.string(),
    description: z.string(),
    structure: z.string().optional(),
    examples: z.array(z.string()).min(1)
});

export const typesZodSchema = z.object({
    types: z.array(typeZodSchema).min(1)
});


// Comparison
export const comparisonZodSchema = z.object({
    title: z.string(),
    description: z.string().optional(),
    items: z.array(z.object({
        label: z.string(),
        description: z.string().optional(),
        examples: z.array(z.string()).min(1)
    })).min(1)
});


// Common mistakes
export const commonMistakeZodSchema = z.object({
    wrong: z.string(),
    correct: z.string(),
    explanation: z.string().optional()
});

export const commonMistakesZodSchema = z.object({
    commonMistakes: z.array(commonMistakeZodSchema).min(1)
});


// Patterns
export const patternZodSchema = z.object({
    structure: z.string(),
    description: z.string().optional(),
    examples: z.array(z.string()).min(1)
});

export const patternsZodSchema = z.object({
    patterns: z.array(patternZodSchema).min(1)
});



////////////////// DISCRIMINATION UNION //////////////////
export const sectionZodSchema = z.discriminatedUnion("type", [
    examplesZodSchema,
    learningTipsZodSchema,
    stagesZodSchema,
    howToFormZodSchema,
    usesZodSchema,
    formationZodSchema,
    typesZodSchema,
    comparisonZodSchema,
    commonMistakesZodSchema,
    patternsZodSchema
]);
