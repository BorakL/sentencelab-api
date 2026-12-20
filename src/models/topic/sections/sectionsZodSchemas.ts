import { z } from "zod";

// Section Base
const sectionBaseZodSchema = z.object({
    title: z.string().trim().min(1).optional()
});

// Examples
export const examplesZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("examples"),
    examples: z.array(z.string()).min(1)
});


// Learning tips
const learningTipZodSchema = z.object({
    title: z.string().trim().min(1).optional(),
    tip: z.string().trim().min(1),
    correct: z.string().trim().min(1).optional(),
    wrong: z.string().trim().min(1).optional()
});

export const learningTipsZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("learningTips"),
    learningTips: z.array(learningTipZodSchema).min(1)
});


// Stages
const stageZodSchema = z.object({
    label: z.string().trim().min(1),
    value: z.string().trim().min(1)
});

export const stagesZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("stages"),
    stages: z.array(stageZodSchema).min(1),
    examples: z.array(z.string()).min(1)
});


// How to form
const structurePartZodSchema = z.object({
    label: z.string().trim().min(1),
    value: z.union([
        z.string().trim().min(1),
        z.array(z.string().trim().min(1)).min(1)
    ])
});

const sentenceStructureZodSchema = z.object({
    parts: z.array(structurePartZodSchema).min(1),
    examples: z.array(z.string()).min(1)
});

export const howToFormZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("howToForm"),
    affirmative: z.array(sentenceStructureZodSchema).optional(),
    negative: z.array(sentenceStructureZodSchema).optional(),
    interrogative: z.array(sentenceStructureZodSchema).optional()
});


// Uses
const useZodSchema = z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    examples: z.array(z.string()).min(1)
});

export const usesZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("uses"),
    uses: z.array(useZodSchema).min(1)
});


// Formation
export const formationZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("formation"),
    rule: z.string().trim().min(1),
    examples: z.array(z.string()).min(1)
});


// Types
const typeZodSchema = z.object({
    title: z.string(),
    description: z.string().trim().min(1),
    structure: z.string().trim().min(1).optional(),
    examples: z.array(z.string()).min(1)
});

export const typesZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("types"),
    types: z.array(typeZodSchema).min(1)
});


// Comparison
export const comparisonZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("comparison"),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1).optional(),
    items: z.array(z.object({
        label: z.string(),
        description: z.string().trim().min(1).optional(),
        examples: z.array(z.string()).min(1)
    })).min(1)
});


// Common mistakes
const commonMistakeZodSchema = z.object({
    wrong: z.string().trim().min(1),
    correct: z.string().trim().min(1),
    explanation: z.string().trim().min(1).optional()
});

export const commonMistakesZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("commonMistakes"),
    commonMistakes: z.array(commonMistakeZodSchema).min(1)
});


// Patterns
const patternZodSchema = z.object({
    structure: z.string().trim().min(1),
    description: z.string().trim().min(1).optional(),
    examples: z.array(z.string()).min(1)
});

export const patternsZodSchema = sectionBaseZodSchema.extend({
    type: z.literal("patterns"),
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
