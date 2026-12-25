import mongoose from "mongoose";
import type { ITopicUse } from "./topicTypes.js";
import { commonMistakesTranslationSchema, comparisonTranslationSchema, examplesTranslationSchema, formationTranslationSchema, howToFormTranslationSchema, learningTipsTranslationSchema, patternsTranslationSchema, sectionTranslationBaseSchema, stagesTranslationSchema, typesTranslationSchema } from "./sections/translations/schemas.js";


export const sectionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            trim: true
        }
    },
    {
        discriminatorKey: "type"
    }
);

export const usesSchema = new mongoose.Schema<ITopicUse>({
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


export const usesTranslationSchema =
    new mongoose.Schema(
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


export const topicTranslationSchema =
    new mongoose.Schema(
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
                type: [usesTranslationSchema],
                default: undefined
            },
            sections: {
                type: [sectionTranslationBaseSchema],
                required: true
            }
        },
        { _id: false }
    );



const sectionsPath = topicTranslationSchema.path<mongoose.Schema.Types.DocumentArray>("sections");

sectionsPath.discriminator("examples", examplesTranslationSchema);
sectionsPath.discriminator("learningTips", learningTipsTranslationSchema);
sectionsPath.discriminator("stages", stagesTranslationSchema);
sectionsPath.discriminator("howToForm", howToFormTranslationSchema);
sectionsPath.discriminator("uses", usesTranslationSchema);
sectionsPath.discriminator("formation", formationTranslationSchema);
sectionsPath.discriminator("types", typesTranslationSchema);
sectionsPath.discriminator("comparison", comparisonTranslationSchema);
sectionsPath.discriminator("commonMistakes", commonMistakesTranslationSchema);
sectionsPath.discriminator("patterns", patternsTranslationSchema);