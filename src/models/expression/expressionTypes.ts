
import type { Model, Document } from "mongoose";
import type { z } from "zod";

import {
    expressionTranslationZodSchema,
    expressionZodSchema
} from "./expressionZodShemas.js";


/////////////// SUBSCHEMAS INTERFACES ///////////////

export interface IExpressionTranslation extends z.infer<
    typeof expressionTranslationZodSchema
> {}


/////////////// MAIN (SCHEMA) INTERFACE ///////////////

export interface IExpression extends z.infer<
    typeof expressionZodSchema
> {}


/////////////// DOCUMENT, MODEL INTERFACES ///////////////

export interface IExpressionDoc extends IExpression, Document {}

export interface IExpressionModel extends Model<IExpressionDoc> {}



/////////////// QUERY INTERFACES ///////////////
