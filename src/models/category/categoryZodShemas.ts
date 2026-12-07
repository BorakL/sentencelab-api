import z from "zod";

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


/////////////// PARAMS SCHEMAS ///////////////