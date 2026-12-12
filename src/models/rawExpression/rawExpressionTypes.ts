import type z from "zod";
import type { rawExpressionCreateInputZodSchema, rawExpressionItemZodSchema, rawExpressionZodSchema } from "./rawExpressionZodShemas.js";
import type { Model, Types } from "mongoose";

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



/////////////// RAW EXPRESSION CREATE PARAMS ///////////////

export interface IRawExpressionCreateInput extends z.infer<
    typeof rawExpressionCreateInputZodSchema
>{}