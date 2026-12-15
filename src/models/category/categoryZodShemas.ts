import z from "zod";
import { AREAS } from "../../types/sharedTypes.js";

/////////////// SUBSCHEMAS ///////////////

export const categoryTranslationZodSchema = z.object({
    title: z.string(),
    about: z.string(),
    area: z.string()
})


/////////////// MAIN SCHEMA ///////////////

export const categoryZodSchema = z.object({
    title: z.string(),
    about: z.string(),
    area: z.string(),
    slug: z.string().optional(),
    translations: z.record(
        z.string(),
        categoryTranslationZodSchema
    ).default({})
})


/////////////// QUERY SCHEMA ///////////////
export const categoryQueryZodSchema = z.object({
    title: z.string()
        .transform(value => value.toLowerCase())
        .optional(),
    area: z.string()
        .transform(value => value.toLocaleLowerCase())
        .pipe(z.enum(AREAS))
        .optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().default(10),
})