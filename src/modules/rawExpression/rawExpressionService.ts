import type { QueryFilter } from "mongoose";
import type { IRawExpression } from "../../models/rawExpression/rawExpressionTypes.js";
import type RawExpressionRepository from "./rawExpressionRepository.js";

class RawExpressionService {
    private repository: RawExpressionRepository;
    constructor(repository: RawExpressionRepository){
        this.repository = repository
    }

    async createRawExpression(data: IRawExpression){
        return await this.repository.createOne(data);
    }

    async getRawExpressionById(id:string){
        return await this.repository.findById(id);
    }

    async getAllRawExpressions(filter: QueryFilter<IRawExpression>){
        return await this.repository.findMany(filter);
    }

    async getPaginatedRawExpression(
        filter: QueryFilter<IRawExpression>,
        page = 1,
        limit = 10
    ){
        return await this.repository.findPaginated(filter, {
            page,
            limit
        })
    }

    async updateRawExpression(id:string, data: Partial<IRawExpression>){
        return await this.repository.updateById(id, data)
    }

    async deleteRawExpression(id:string){
        return await this.repository.deleteById(id)
    }
}

export default RawExpressionService;