import type { QueryFilter, Types } from "mongoose";
import type { IRawExpression, IRawExpressionCreateInput } from "../../models/rawExpression/rawExpressionTypes.js";
import type RawExpressionRepository from "./rawExpressionRepository.js";
import { rawExpressionCreateInputZodSchema, rawExpressionZodSchema } from "../../models/rawExpression/rawExpressionZodShemas.js";
import { rawExpressionGenerationInputZodSchema } from "../../generation/schemas/rawExpressionZodSchemas.js";
import { generateRawExpression } from "../../generation/generators/rawExpressionGenerator.js";
import { filterGeneratedRawExpressions } from "../../utils/rawExpressionUtils.js";
import type { IPaginationQueryType } from "../../types/sharedTypes.js";

class RawExpressionService {
    private repository: RawExpressionRepository;
    constructor(repository: RawExpressionRepository){
        this.repository = repository
    }

    async createRawExpression(params: IRawExpressionCreateInput){
        // 1. Validate raw expression parameters
        const validatedParams = rawExpressionCreateInputZodSchema.parse(params);

        // 2. Validate AI generation parameters
        const validatedGenerationParams = rawExpressionGenerationInputZodSchema.parse({
            type: validatedParams.type,
            letter: validatedParams.letter,
            maxCount: validatedParams.maxCount,
            customInstruction: validatedParams.customInstructions
        })

        // 3. Generate raw expressions
        const generatedRawExpressions = await generateRawExpression(validatedGenerationParams)

        // 4. Filter generated expressions
        const filteredExpressions = filterGeneratedRawExpressions({
            expressions: generatedRawExpressions,
            type: validatedParams.type,
            letter: validatedParams.letter
        })

        // 5. Validate raw expressions data before database insertion
        const validatedData = rawExpressionZodSchema.parse({
            type: params.type,
            letter: params.letter,
            rawExpressions: filteredExpressions.map(g => { return {text: g, processed: false}})
        })

        // 5. Create raw expression document
        return await this.repository.createOne(validatedData);
    }

    async getRawExpressionById(id:string){
        return await this.repository.findById(id);
    }

    async getAllRawExpressions(filter: QueryFilter<IRawExpression>){
        return await this.repository.findMany(filter);
    }

    async getPaginatedRawExpression(
        filter: QueryFilter<IRawExpression>,
        paginationQuery: IPaginationQueryType
    ){
        return await this.repository.findPaginated(filter, paginationQuery)
    }

    async updateRawExpression(
        id:string | Types.ObjectId, 
        data: Partial<IRawExpression>
    ){
        return await this.repository.updateById(
            id, 
            data
        )
    }

    async deleteRawExpression(id:string){
        return await this.repository.deleteById(id)
    }
}

export default RawExpressionService;