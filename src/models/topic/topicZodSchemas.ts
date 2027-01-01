
import { z } from "zod";
import { sectionZodSchema } from "./sections/sectionsZodSchemas.js";
import {sectionTranslationZodSchema} from "./sections/translations/sectionTranslationZodSchemas.js";
import { objectIdZodSchema } from "../../utils/zodSchemas.js";
import { TRANSLATION_LANGUAGE } from "../../types/grammarTypes.js";


/////////////// SUBSCHEMAS ///////////////

export const useZodSchema = z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    examples: z.array(z.string().trim().min(1)).min(1),
    imagePrompt: z.string().trim().min(1).optional(),
    imageId: z.string().trim().min(1).optional()
});

export const usesTranslationZodSchema =
    useZodSchema.pick({
        title: true,
        description: true,
        examples: true
    }).extend({
        useId: objectIdZodSchema
    });


export const topicTranslationZodSchema = z.object({
    title: z.string().trim().min(1),
    explanation: z.string().trim().min(1),
    uses: z.array(
            usesTranslationZodSchema
        ).min(1).optional(),
    sections: z.array(
            sectionTranslationZodSchema
        ),
    narration: z.string().trim().min(1)
});

/////////////// MAIN SCHEMA ///////////////

export const topicZodSchema = z.object({
    title: z.string().trim().min(1),
    categoryId: objectIdZodSchema,
    explanation: z.string().trim().min(1),
    generationPrompt: z.string().trim().min(1),
    slug: z.string().trim().min(1).optional(),
    sections: z.array(sectionZodSchema).min(1),
    uses: z.array(useZodSchema).min(1).optional(),
    narration: z.string().trim().min(1),
    translations: z.partialRecord(
        z.enum(TRANSLATION_LANGUAGE),
        topicTranslationZodSchema
    ).optional()
});


/////////////// PARAMS SCHEMAS ///////////////

export const topicCreateInputZodSchema = z.object({
    categoryId: objectIdZodSchema,
    topicTitle: z.string().trim().min(1)
});

export const topicTranslationParamsZodSchema = z.object({
    id: z.string().regex(
        /^[0-9a-fA-F]{24}$/,
        "Invalid Topic ID"
    ),
    language: z.enum(TRANSLATION_LANGUAGE)
});


/////////////// QUERY SCHEMAS ///////////////

export const topicQueryZodSchema = z.object({
    title: z.string().transform(value => value.toLowerCase()).optional(),
    page: z.coerce.number()
        .int()
        .positive()
        .default(1),
    limit: z.coerce.number()
        .int()
        .positive()
        .default(10),
})