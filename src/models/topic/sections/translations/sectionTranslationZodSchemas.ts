import { z } from "zod";

const translatedText = z.string().trim().min(1);

const translatedExamples = z.array(translatedText).min(1);

const sectionTranslationBaseZodSchema = z.object({
    sectionId: z.string().min(1),
    title: translatedText.optional(),
    narration: translatedText.optional()
});

export const examplesTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("examples"),
        examples: translatedExamples
    });

export const learningTipsTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("learningTips"),
        learningTips: z.array(
            z.object({
                title: translatedText.optional(),
                tip: translatedText
            })
        ).min(1)
    });

export const stagesTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("stages"),
        stages: z.array(
            z.object({
                label: translatedText
            })
        ).min(1),
        examples: translatedExamples
    });


const formationPartTranslationZodSchema = z.object({
    label: translatedText
});

const sentenceFormTranslationZodSchema = z.object({
    parts: z.array(
        formationPartTranslationZodSchema
    ).min(1),
    examples: translatedExamples
});

export const howToFormTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("howToForm"),

        affirmative: z.array(
            sentenceFormTranslationZodSchema
        ).optional(),

        negative: z.array(
            sentenceFormTranslationZodSchema
        ).optional(),

        interrogative: z.array(
            sentenceFormTranslationZodSchema
        ).optional()
    });


export const formationTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("formation"),
        rule: translatedText,
        examples: translatedExamples
    });


export const typesTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("types"),
        types: z.array(
            z.object({
                title: translatedText,
                description: translatedText,
                examples: translatedExamples
            })
        ).min(1)
    });


export const comparisonTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("comparison"),
        title: translatedText,
        description: translatedText.optional(),
        items: z.array(
            z.object({
                label: translatedText,
                description: translatedText.optional(),
                examples: translatedExamples
            })
        ).min(1)
    });


export const commonMistakesTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("commonMistakes"),
        commonMistakes: z.array(
            z.object({
                explanation: translatedText.optional()
            })
        ).min(1)
    });


export const patternsTranslationZodSchema =
    sectionTranslationBaseZodSchema.extend({
        type: z.literal("patterns"),
        patterns: z.array(
            z.object({
                description: translatedText.optional(),
                examples: translatedExamples
            })
        ).min(1)
    });


export const sectionTranslationZodSchema =
    z.discriminatedUnion("type", [
        examplesTranslationZodSchema,
        learningTipsTranslationZodSchema,
        stagesTranslationZodSchema,
        howToFormTranslationZodSchema,
        formationTranslationZodSchema,
        typesTranslationZodSchema,
        comparisonTranslationZodSchema,
        commonMistakesTranslationZodSchema,
        patternsTranslationZodSchema
    ]);