
import type { Model, Document } from "mongoose";
import type { z } from "zod";

import {
    expressionCreateInputZodSchema,
    expressionMeaningZodSchema,
    expressionTranslationZodSchema,
    expressionZodSchema
} from "./expressionZodShemas.js";


/////////////// SUBSCHEMAS INTERFACES ///////////////
export interface IExpressionTranslation extends z.infer<
    typeof expressionTranslationZodSchema
> {}
export interface IExpressionMeaning extends z.infer<
    typeof expressionMeaningZodSchema
>{}


/////////////// MAIN (SCHEMA) INTERFACE ///////////////
export interface IExpression extends z.infer<
    typeof expressionZodSchema
> {}


/////////////// DOCUMENT, MODEL INTERFACES ///////////////
export interface IExpressionDoc extends IExpression, Document {}
export interface IExpressionModel extends Model<IExpressionDoc> {}



/////////////// CREATE PARAMS ///////////////
export interface IExpressionCreateInput extends z.infer<
    typeof expressionCreateInputZodSchema
>{}


/////////////// QUERY INTERFACES ///////////////
export interface IExpressionQuery {
    page?: number;
    limit?: number;
    type?: string;
    level?: string;
    text?: string;
}