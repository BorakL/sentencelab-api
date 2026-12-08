import RawExpressionModel from "../../models/rawExpression/rawExpressionModel.js";
import type { IRawExpressionDoc } from "../../models/rawExpression/rawExpressionTypes.js";
import BaseRepository from "../../repositories/baseRepository.js";

class RawExpressionRepository extends BaseRepository<IRawExpressionDoc>{
    constructor(){
        super(RawExpressionModel)
    }
}

export default RawExpressionRepository