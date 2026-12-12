import mongoose from "mongoose";
import type { IExpressionMeaning, IExpressionTranslation } from "./expressionTypes.js";

export const expressionTranslationSchema = new mongoose.Schema<IExpressionTranslation>(
    {
      text: {
        type: String,
        required: true,
        trim: true
      },
      type: {
        type: String,
        required: true,
        trim: true
      },
      meaning: {
        type: String,
        required: true,
        trim: true
      }
    },
    {
      _id: false
    }
  );

  export const expressionMeaningSchema = new mongoose.Schema<IExpressionMeaning>(
    {
        meaning: {
            type: String,
            required: true,
            trim: true
        },
        example: {
            type: String,
            required: true,
            trim: true
        },
        imagePrompt: {
            type: String,
            default: null
        },
        imageId: {
            type: String,
            default: null
        }
    },
    {
        _id: true
    }
);