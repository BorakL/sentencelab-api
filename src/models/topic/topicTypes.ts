
import type { Model, Document } from "mongoose";
import type { z, infer as ZodInfer } from "zod";

import {
    topicCreateInputZodSchema,
    topicTranslationZodSchema,
    topicZodSchema,
    usesTranslationZodSchema,
    usesZodSchema
} from "./topicZodSchemas.js";


/////////////// SUBSCHEMAS TYPES ///////////////

export interface ITopicUse extends z.infer<typeof usesZodSchema> {};
export interface IUsesTranslation
    extends z.infer<typeof usesTranslationZodSchema> {}

export interface ITopicTranslation
    extends z.infer<typeof topicTranslationZodSchema> {}

/////////////// MAIN (SCHEMA) INTERFACE ///////////////

type ITopic = z.infer<typeof topicZodSchema>;


/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface ITopicDoc extends ITopic, Document {}
export interface ITopicModel extends Model<ITopicDoc> {}


/////////////// PARAMS TYPES ///////////////

export interface ITopicCreateInput extends z.infer<typeof topicCreateInputZodSchema> {};

/////////////// QUERY PARAMS ///////////////