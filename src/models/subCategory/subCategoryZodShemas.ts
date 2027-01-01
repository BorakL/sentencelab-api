import z from "zod";
import { objectIdZodSchema } from "../../utils/zodSchemas.js";

/////////////// SUBSCHEMAS ///////////////

export const subcategoryTranslationZodSchema = z.object({
    title: z.string().trim().min(1),
    about: z.string().trim().min(1),
    narration: z.string().trim().min(1)
})


/////////////// MAIN SCHEMA ///////////////

export const subcategoryZodSchema = z.object({
    title: z.string().trim().min(1),
    about: z.string().trim().min(1),
    categoryId: objectIdZodSchema,
    slug: z.string().optional(),
    narration: z.string().trim().min(1),
    translations: z.record(
        z.string(),
        subcategoryTranslationZodSchema
    ).default({})
})


// CREATE SCHEMA

export const subcategoryCreateZodSchema =
    subcategoryZodSchema.omit({
        slug: true,
        translations: true
    });

// UPDATE SCHEMA

export const subcategoryUpdateZodSchema =
    subcategoryCreateZodSchema.partial();



// QUERY SCHEMA
export const subcategoryQueryZodSchema = z.object({
    title: z.string()
        .trim()
        .toLowerCase()
        .optional(),
    categoryId: objectIdZodSchema.optional()
});