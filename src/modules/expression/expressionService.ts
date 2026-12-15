import type { QueryFilter } from "mongoose";
import type { IExpression, IExpressionCreateInput, IExpressionDoc } from "../../models/expression/expressionTypes.js";
import type ExpressionRepository from "./expressionRepository.js";
import { expressionCreateInputZodSchema, expressionZodSchema } from "../../models/expression/expressionZodShemas.js";
import { expressionGenerationInputZodSchema } from "../../generation/schemas/expressionZodSchemas.js";
import { generateExpression } from "../../generation/generators/expressionGenerator.js";
import { normalizeExpressionText } from "../../utils/normalizeExpressionText.js";
import { ConflictError } from "../../errors/conflictError.js";
import type { ExpressionType } from "../../types/grammarTypes.js";
import RawExpressionRepository from "../rawExpression/rawExpressionRepository.js";
import RawExpressionService from "../rawExpression/rawExpressionService.js";
import type { IRawExpressionDoc } from "../../models/rawExpression/rawExpressionTypes.js";
import type { IPaginationQueryType } from "../../types/sharedTypes.js";

class ExpressionService {
    private repository: ExpressionRepository;
    constructor(repository: ExpressionRepository){
        this.repository = repository;
    }

    async createExpression(params: IExpressionCreateInput) {
        // 1. Validate creation parameters
        const validatedParams = expressionCreateInputZodSchema.parse(params);

        // 2. Normalize expression text
        const normalizedText = normalizeExpressionText(validatedParams.text);

        // 3. Check if expression already exists (when type is known)
        if (validatedParams.type) {
            const existingExpression = await this.repository.findOneOrNull({
                normalizedText,
                type: validatedParams.type
            });

            if (existingExpression) {
                throw new ConflictError(
                    `Expression "${validatedParams.text}" already exists.`
                );
            }
        }

        // 4. Validate AI generation parameters
        const validatedGenerationParams =
            expressionGenerationInputZodSchema.parse(validatedParams);

        // 5. Generate expression content
        const generatedExpression =
            await generateExpression(validatedGenerationParams);

        // 6. Check if expression already exists (when type is determined by AI)
        if (!validatedParams.type) {
            const existingExpression = await this.repository.findOneOrNull({
                normalizedText,
                type: generatedExpression.type
            });

            if (existingExpression) {
                throw new ConflictError(
                    `Expression "${validatedParams.text}" already exists.`
                );
            }
        }

        // 7. Validate expression before database insertion
        const validatedData = expressionZodSchema.parse({
            ...generatedExpression,
            text: validatedParams.text,
            normalizedText,
            ...(validatedParams.type && { type: validatedParams.type })
        });

        return await this.repository.createOne(validatedData);
    }




    async createExpressionsByType(type: ExpressionType) {
        const rawExpressionRepository = new RawExpressionRepository();
        const rawExpressionService = new RawExpressionService(rawExpressionRepository);

        const rawExpressions: IRawExpressionDoc[] = await rawExpressionService.getAllRawExpressions({
            type
        });

        for (const rawExpression of rawExpressions) {
            for (const rawExpressionItem of rawExpression.rawExpressions) {
                if (rawExpressionItem.processed) {
                    continue;
                }

                try {
                    await this.createExpression({
                        text: rawExpressionItem.text,
                        type
                    });
                } catch (error) {
                    if (error instanceof ConflictError) {
                        // Expression already exists, so consider it processed.
                    } else {
                        console.error(
                            `Failed to create expression "${rawExpressionItem.text}":`,
                            error
                        );

                        continue;
                    }
                }

                rawExpressionItem.processed = true;

                try {
                    await rawExpressionService.updateRawExpression(
                        rawExpression._id,
                        {
                            rawExpressions: rawExpression.rawExpressions
                        }
                    )
                } catch (error) {
                    rawExpressionItem.processed = false;

                    console.error(
                        `Failed to update raw expression "${rawExpressionItem.text}":`,
                        error
                    );
                }
            }
        }
    }





    async getExpressionById(id:string){
        return await this.repository.findById(id);
    }

    async getAllExpressions(filter:QueryFilter<IExpression>){
        return await this.repository.findMany(filter);
    }

    async getPaginatedExpressions(
        filter: QueryFilter<IExpression>,
        paginationQuery: IPaginationQueryType
    ){
        return await this.repository.findPaginated(filter, paginationQuery)
    }

    async updateExpression(id:string, data: Partial<IExpression>){
        return await this.repository.updateById(id, data)
    }

    async deleteExpression(id:string){
        return await this.repository.deleteById(id)
    }
}

export default ExpressionService;