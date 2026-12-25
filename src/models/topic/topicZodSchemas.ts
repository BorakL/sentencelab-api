
import { z } from "zod";
import { sectionZodSchema } from "./sections/sectionsZodSchemas.js";
import {sectionTranslationZodSchema} from "./sections/translations/sectionTranslationZodSchemas.js";


/////////////// SUBSCHEMAS ///////////////

export const usesZodSchema = z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    examples: z.array(z.string().trim().min(1)).min(1),
    imagePrompt: z.string().trim().min(1).optional(),
    imageId: z.string().trim().min(1).optional()
});

export const usesTranslationZodSchema =
    usesZodSchema.pick({
        title: true,
        description: true,
        examples: true
    }).extend({
        useId: z.string().min(1)
    });


export const topicTranslationZodSchema = z.object({
    title: z.string().trim().min(1),

    explanation: z.string().trim().min(1),

    uses: z.array(
        usesTranslationZodSchema
    ).min(1).optional(),

    sections: z.array(
        sectionTranslationZodSchema
    )
});

/////////////// MAIN SCHEMA ///////////////

export const topicZodSchema = z.object({
    title: z.string().min(1),
    categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),
    explanation: z.string(),
    generationPrompt: z.string(),
    slug: z.string().optional(),
    sections: z.array(sectionZodSchema).min(1),
    uses: z.array(usesZodSchema).min(1).optional(),
    translations: z.record(
        z.string(),
        topicTranslationZodSchema
    ).optional()
});


/////////////// PARAMS SCHEMAS ///////////////

export const topicCreateInputZodSchema = z.object({
    categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),
    topicTitle: z.string().trim().min(1)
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