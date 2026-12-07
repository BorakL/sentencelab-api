
import type { Model, Types, Document } from "mongoose";
import type { z, infer as ZodInfer } from "zod";

import {
    topicCreateInputZodSchema,
    topicTranslationsZodSchema
} from "./topicZodSchemas.js";


/////////////// SUBSCHEMAS TYPES ///////////////

export interface ITopicTranslations extends z.infer<typeof topicTranslationsZodSchema> {};

/////////////// MAIN (SCHEMA) INTERFACE ///////////////

export interface ITopic {
    title: string;
    categoryId: Types.ObjectId;
    summary: string;
    explanation: string;
    generationPrompt: string;
    translations: Record<string, ITopicTranslations>;
}


/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface ITopicDoc extends ITopic, Document {}
export interface ITopicModel extends Model<ITopicDoc> {}


/////////////// PARAMS TYPES ///////////////

export interface ITopicCreateInput extends z.infer<typeof topicCreateInputZodSchema> {};

/////////////// QUERY PARAMS ///////////////