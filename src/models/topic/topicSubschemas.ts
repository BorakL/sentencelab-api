import mongoose from "mongoose";
import type { ITopicUse } from "./topicTypes.js";
import { sectionTranslationBaseSchema, sectionTranslationSchemas } from "./sections/translations/sectionSchemas.js";
import { SECTION_TYPES } from "../../types/grammarSectionSchemas.js";


export const sectionSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: SECTION_TYPES,
            required: true
        },
        title: {
            type: String,
            trim: true
        },
        narration: {
            type: String,
            trim: true
        }
    },
    {
        discriminatorKey: "type"
    }
);

export const useSchema = new mongoose.Schema<ITopicUse>({
    title: {
        type: String,
        trim: true,
        required: true
    },
    description: {
        type: String,
        trim: true,
        required: true
    },
    examples: {
        type: [{
            type: String,
            trim: true,
            required: true
        }],
        required: true,
        validate: {
            validator: (value: string[]) => value.length > 0,
            message: "At least one example is required."
        }
    },
    imagePrompt: {
        type: String,
        trim: true
    },
    imageId: {
        type: String,
        trim: true
    }
});


export const useTranslationSchema = new mongoose.Schema(
        {
            useId: {
                type: mongoose.Schema.Types.ObjectId,
                required: true
            },
            title: {
                type: String,
                trim: true,
                required: true
            },
            description: {
                type: String,
                trim: true,
                required: true
            },
            examples: {
                type: [String],
                required: true
            }
        },
        { _id: false }
    );


export const topicTranslationSchema = new mongoose.Schema(
        {
            title: {
                type: String,
                trim: true,
                required: true
            },
            explanation: {
                type: String,
                trim: true,
                required: true
            },
            uses: {
                type: [useTranslationSchema],
                default: undefined
            },
            sections: {
                type: [sectionTranslationBaseSchema],
                required: true
            },
            narration: {
                type: String,
                trim: true,
                required: true
            }
        },
        { _id: false }
    );



const sectionsPath = topicTranslationSchema.path<mongoose.Schema.Types.DocumentArray>("sections");

Object.entries(sectionTranslationSchemas).forEach(
    ([type, schema]) => {
        sectionsPath.discriminator(type, schema);
    }
);