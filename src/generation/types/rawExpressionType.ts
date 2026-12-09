import type z from "zod";
import type { rawExpressionGenerationInputZodSchema } from "../schemas/rawExpressionZodSchemas.js";

export interface IRawExpressionGenerationInput extends z.infer<
    typeof rawExpressionGenerationInputZodSchema
>{}