import type { Model, Document } from "mongoose";
import type { z } from "zod";
import type { subCategoryTranslationZodSchema, subCategoryZodSchema } from "./subCategoryZodShemas.js";

/////////////// SUBSCHEMAS INTERFACES ///////////////

export interface ISubCategoryTranslations extends z.infer<typeof subCategoryTranslationZodSchema> {}


/////////////// MAIN (SCHEMA) INTERFACE ///////////////

export interface ISubCategory extends z.infer<typeof subCategoryZodSchema> {}


/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface ISubCategoryDoc extends ISubCategory, Document {}
export interface ISubCategoryModel extends Model<ISubCategoryDoc> {}