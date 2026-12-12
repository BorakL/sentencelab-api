import mongoose from "mongoose";
import slugify from "slugify";

import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";
import type { IExpressionDoc, IExpressionModel } from "./expressionTypes.js";

import {
    expressionMeaningSchema,
    expressionTranslationSchema
} from "./expressionSubschemas.js";


const expressionSchema = new mongoose.Schema<IExpressionDoc>(
    {
        text: {
            type: String,
            required: true,
            trim: true
        },
        normalizedText: {
            type: String,
            required: true,
            trim: true
        },
        type: {
            type: String,
            enum: EXPRESSION_TYPES,
            required: true
        },
        meanings: {
            type: [expressionMeaningSchema],
            required: true,
            validate: {
                validator: (value: unknown[]) => value.length > 0,
                message: "Expression must have at least one meaning."
            }
        },
        slug: {
            type: String,
            required: true,
            trim: true
        },
        translations: {
            type: Map,
            of: expressionTranslationSchema,
            default: {}
        }
    },
    {
        timestamps: true
    }
);

// Sprečavanje duplikata
expressionSchema.index(
    { normalizedText: 1, type: 1 },
    { unique: true }
);

expressionSchema.pre("validate", function () {
    if (this.isNew || this.isModified("text")) {
        this.slug = slugify(this.text, {
            lower: true,
            strict: true
        });
    }
});

const ExpressionModel = mongoose.model<IExpressionDoc, IExpressionModel>(
    "Expression",
    expressionSchema
);

export default ExpressionModel;