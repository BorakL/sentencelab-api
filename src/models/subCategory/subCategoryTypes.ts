import type {
    Model,
    Document,
    Types
} from "mongoose";

import type { z } from "zod";

import type {
    subcategoryTranslationZodSchema,
    subcategoryZodSchema,
    subcategoryCreateZodSchema,
    subcategoryUpdateZodSchema
} from "./subcategoryZodShemas.js";

// TRANSLATION

export interface ISubcategoryTranslations
    extends z.infer<
        typeof subcategoryTranslationZodSchema
    > {}

// INPUT TYPES

export type ISubcategoryCreateInput =
    z.infer<typeof subcategoryCreateZodSchema>;

export type ISubcategoryUpdateInput =
    z.infer<typeof subcategoryUpdateZodSchema>;

// STORED DATA

export interface ISubcategory extends Omit<
    z.infer<typeof subcategoryZodSchema>,
    "categoryId" | "slug" | "translations"
> {
    categoryId: Types.ObjectId;
    slug: string;
    translations: Map<string, ISubcategoryTranslations>;
    createdAt: Date;
    updatedAt: Date;
}

// DOCUMENT AND MODEL

export interface ISubcategoryDoc
    extends ISubcategory, Document {}

export interface ISubcategoryModel
    extends Model<ISubcategoryDoc> {}