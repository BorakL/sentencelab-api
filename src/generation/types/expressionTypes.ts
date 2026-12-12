import type z from "zod";
import type { expressionGenerationInputZodSchema, expressionGenerationOutputWithoutTypeZodSchema, expressionGenerationOutputZodSchema } from "../schemas/expressionZodSchemas.js";

export interface IExpressionGenerationInput extends z.infer<
    typeof expressionGenerationInputZodSchema
>{}

export interface IExpressionGenerationOutput extends z.infer<
    typeof expressionGenerationOutputZodSchema
>{}

export interface IExpressionGenerationOutputWithoutTypeZodSchema extends z.infer<
    typeof expressionGenerationOutputWithoutTypeZodSchema
>{}