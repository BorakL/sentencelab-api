import z from "zod";
import { commonMistakesZodSchema, comparisonZodSchema, examplesZodSchema, formationZodSchema, howToFormZodSchema, learningTipsZodSchema, patternsZodSchema, stagesZodSchema, typesZodSchema, usesZodSchema } from "../models/topic/sections/sectionsZodSchemas.js";

export const sectionSchemas = {
    examples: examplesZodSchema,
    learningTips: learningTipsZodSchema,
    stages: stagesZodSchema,
    howToForm: howToFormZodSchema,
    uses: usesZodSchema,
    formation: formationZodSchema,
    types: typesZodSchema,
    comparison: comparisonZodSchema,
    commonMistakes: commonMistakesZodSchema,
    patterns: patternsZodSchema
} as const;

export type SectionType = keyof typeof sectionSchemas;

export const sectionJsonSchemas = Object.fromEntries(
    Object.entries(sectionSchemas).map(([name, schema]) => [
        name,
        z.toJSONSchema(schema)
    ])
)