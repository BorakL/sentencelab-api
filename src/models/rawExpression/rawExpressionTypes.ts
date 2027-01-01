import type z from "zod";
import type { rawExpressionCreateInputZodSchema, rawExpressionItemZodSchema, rawExpressionQueryZodSchema, rawExpressionZodSchema } from "./rawExpressionZodShemas.js";
import type { Document, Model, Types } from "mongoose";

/////////////// SUBSCHEMAS INTERFACES ///////////////

export interface IRawExpressionItem extends z.infer<
    typeof rawExpressionItemZodSchema
>{}


/////////////// MAIN (SCHEMA) INTERFACES ///////////////

export interface IRawExpression extends z.infer<
    typeof rawExpressionZodSchema
>{}


/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface IRawExpressionDoc extends IRawExpression, Document {
    _id: Types.ObjectId;
}
export interface IRawExpressionModel extends Model<IRawExpressionDoc> {}


/////////////// QUERY INTERFACES ///////////////
export interface IRawExpressionQuery extends z.infer<
    typeof rawExpressionQueryZodSchema
>{}


/////////////// RAW EXPRESSION CREATE PARAMS ///////////////

export interface IRawExpressionCreateInput extends z.infer<
    typeof rawExpressionCreateInputZodSchema
>{}