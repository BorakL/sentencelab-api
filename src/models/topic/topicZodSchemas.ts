
import { z } from "zod";
import { sectionZodSchema } from "./sections/sectionsZodSchemas.js";


/////////////// SUBSCHEMAS ///////////////

export const topicTranslationsZodSchema = z.object({
    title: z.string().min(1),
    summary: z.string(),
    explanation: z.string()
});

/////////////// MAIN SCHEMA ///////////////

export const topicZodSchema = z.object({
    title: z.string().min(1),
    categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),
    explanation: z.string(),
    generationPrompt: z.string(),
    slug: z.string().optional(),
    translations: z.record(
        z.string(),
        topicTranslationsZodSchema
    ).default({}),
    sections: z.array(sectionZodSchema).min(1)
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