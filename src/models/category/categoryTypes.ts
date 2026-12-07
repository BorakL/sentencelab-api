import type { Model, Document } from "mongoose";
import type { IBaseQuery } from "../../types/sharedTypes.js";
import type { z } from "zod";
import type { categoryTranslationZodSchema, categoryZodSchema } from "./categoryZodShemas.js";


/////////////// SUBSCHEMAS INTERFACES ///////////////

export interface ICategoryTranslations extends z.infer<typeof categoryTranslationZodSchema> {}


/////////////// MAIN (SCHEMA) INTERFACE ///////////////

export interface ICategory extends z.infer<typeof categoryZodSchema> {}


/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface ICategoryDoc extends ICategory, Document {}
export interface ICategoryModel extends Model<ICategoryDoc> {}


/////////////// PARAMS INTERFACES (PARAMS CREATE, PARAMS UPDATE) ///////////////


/////////////// QUERY INTERFACES ///////////////

export interface ICategoryQuery extends IBaseQuery {
    search?: string;
}