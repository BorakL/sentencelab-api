import z from "zod";
import { commonMistakesZodSchema, comparisonZodSchema, examplesZodSchema, formationZodSchema, howToFormZodSchema, learningTipsZodSchema, patternsZodSchema, stagesZodSchema, typesZodSchema } from "../models/topic/sections/sectionsZodSchemas.js";

export const sectionSchemas = {
    examples: examplesZodSchema,
    learningTips: learningTipsZodSchema,
    stages: stagesZodSchema,
    howToForm: howToFormZodSchema,
    formation: formationZodSchema,
    types: typesZodSchema,
    comparison: comparisonZodSchema,
    commonMistakes: commonMistakesZodSchema,
    patterns: patternsZodSchema
} as const;

export type SectionType = keyof typeof sectionSchemas;
export const SECTION_TYPES = Object.keys(sectionSchemas) as SectionType[];

export const sectionJsonSchemas = Object.fromEntries(
    Object.entries(sectionSchemas).map(([name, schema]) => [
        name,
        z.toJSONSchema(schema)
    ])
)