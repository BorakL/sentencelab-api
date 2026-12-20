
import type { Model, Document } from "mongoose";
import type { z, infer as ZodInfer } from "zod";

import {
    topicCreateInputZodSchema,
    topicTranslationsZodSchema,
    topicZodSchema
} from "./topicZodSchemas.js";


/////////////// SUBSCHEMAS TYPES ///////////////

export interface ITopicTranslations extends z.infer<typeof topicTranslationsZodSchema> {};

/////////////// MAIN (SCHEMA) INTERFACE ///////////////

type ITopic = z.infer<typeof topicZodSchema>;


/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface ITopicDoc extends ITopic, Document {}
export interface ITopicModel extends Model<ITopicDoc> {}


/////////////// PARAMS TYPES ///////////////

export interface ITopicCreateInput extends z.infer<typeof topicCreateInputZodSchema> {};

/////////////// QUERY PARAMS ///////////////