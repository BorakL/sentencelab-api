import mongoose from "mongoose";
import { EXPRESSION_TYPES } from "../../types/grammarTypes.js";
import { ENGLISH_LETTERS } from "../../types/sharedTypes.js";
import type { IRawExpressionDoc, IRawExpressionModel } from "./rawExpressionTypes.js";

const rawExpressionItemSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        trim: true
    },
    processed: {
        type: Boolean,
        required: true
    }
},{
    _id: true
})

const rawExpressionSchema = new mongoose.Schema<IRawExpressionDoc>({
    type: {
        type: String,
        enum: EXPRESSION_TYPES,
        required: true
    },
    letter: {
        type: String,
        enum: ENGLISH_LETTERS,
        required: true
    },
    rawExpressions: {
        type: [rawExpressionItemSchema],
        required: true
    }
},{
    _id:true
})

const RawExpressionModel = mongoose.model<IRawExpressionDoc,IRawExpressionModel>("RawExpression", rawExpressionSchema);

export default RawExpressionModel;