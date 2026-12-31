import z from "zod";
import { AREAS } from "../../types/sharedTypes.js";
import { objectIdZodSchema } from "../../utils/zodSchemas.js";

/////////////// SUBSCHEMAS ///////////////

export const subCategoryTranslationZodSchema = z.object({
    title: z.string().trim().min(1),
    about: z.string().trim().min(1),
    narration: z.string().trim().min(1)
})


/////////////// MAIN SCHEMA ///////////////

export const subCategoryZodSchema = z.object({
    title: z.string().trim().min(1),
    about: z.string().trim().min(1),
    slug: z.string().optional(),
    narration: z.string().trim().min(1),
    translations: z.record(
        z.string(),
        subCategoryTranslationZodSchema
    ).default({})
})


/////////////// QUERY SCHEMA ///////////////
export const subCategoryQueryZodSchema = z.object({
    title: z.string()
        .transform(value => value.toLowerCase())
        .optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().default(10),
})