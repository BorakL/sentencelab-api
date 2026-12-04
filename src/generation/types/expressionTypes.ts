import type z from "zod";
import type { expressionAIOutputZodSchema, expressionGenerationParamsZodSchema } from "../schemas/expressionZodSchemas.js";

export interface IExpressionGenerationParams extends z.infer<
    typeof expressionGenerationParamsZodSchema
>{}

export interface IExpressionAIOutput extends z.infer<
    typeof expressionAIOutputZodSchema
>{}