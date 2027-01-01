import type {
    Model,
    Document,
    Types
} from "mongoose";

import type { z } from "zod";

import type {sectionZodSchema} from "./sections/sectionsZodSchemas.js";

import type {ISectionTranslation} from "./sections/translations/sectionTranslationTypes.js";

import {
    topicCreateInputZodSchema,
    topicTranslationZodSchema,
    topicZodSchema,
    usesTranslationZodSchema,
    useZodSchema
} from "./topicZodSchemas.js";




/////////////// SUBSCHEMAS TYPES ///////////////

export interface ITopicUse extends z.infer<typeof useZodSchema> {};
export type ITopicUseStored = ITopicUse & {
    _id: Types.ObjectId;
};

export type ISection = z.infer<typeof sectionZodSchema>;

export type ISectionStored = ISection & {
    _id: Types.ObjectId;
};

/// Translation
export interface IUsesTranslation extends z.infer<typeof usesTranslationZodSchema> {}
export interface ITopicTranslation extends z.infer<typeof topicTranslationZodSchema> {}
export interface IUsesTranslation extends z.infer<typeof usesTranslationZodSchema> {}
export interface ITopicTranslation extends z.infer<typeof topicTranslationZodSchema> {}

export type IUseTranslationStored =
    Omit<IUsesTranslation, "useId"> & {
        useId: Types.ObjectId;
    };

export type ISectionTranslationStored =
    ISectionTranslation extends infer T
        ? T extends { sectionId: string }
            ? Omit<T, "sectionId"> & {
                sectionId: Types.ObjectId;
            }
            : never
        : never;

export type ITopicTranslationStored =
    Omit<ITopicTranslation, "uses" | "sections"> & {
        uses?: IUseTranslationStored[];
        sections: ISectionTranslationStored[];
    };




/////////////// MAIN (SCHEMA) INTERFACE ///////////////

export type ITopic = Omit<
    z.infer<typeof topicZodSchema>,
    "categoryId" |
    "slug" |
    "uses" |
    "sections" |
    "translations"
> & {
    categoryId: Types.ObjectId;
    slug: string;

    uses?: ITopicUseStored[];
    sections: ISectionStored[];
    narration: string;

    translations?: Map<string, ITopicTranslationStored>;

    createdAt: Date;
    updatedAt: Date;
};




/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface ITopicDoc extends ITopic, Document {}
export interface ITopicModel extends Model<ITopicDoc> {}


/////////////// PARAMS TYPES ///////////////

export interface ITopicCreateInput extends z.infer<typeof topicCreateInputZodSchema> {};

/////////////// QUERY PARAMS ///////////////