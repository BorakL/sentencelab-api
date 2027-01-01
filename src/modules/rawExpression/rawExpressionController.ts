import type { NextFunction, Request, Response } from "express";
import RawExpressionService from "./rawExpressionService.js";
import RawExpressionRepository from "./rawExpressionRepository.js";
import { paginationQueryZodSchema } from "../../types/sharedZodSchemas.js";
import { rawExpressionQueryZodSchema } from "../../models/rawExpression/rawExpressionZodShemas.js";

class RawExpressionController {
    private service: RawExpressionService;
    constructor(service: RawExpressionService){
        this.service = service
    }

    async createRawExpression(req:Request, res:Response, next: NextFunction){
        try{
            const rawExpression = await this.service.createRawExpression(req.body)
            res.status(201).json({
                success: true,
                data: rawExpression
            })
        }catch(error){
            next(error)
        } 
    }

    async getRawExpressionById(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const {id} = req.params;
            const rawExpression = await this.service.getRawExpressionById(id);
            res.status(200).json({
                success: true,
                data: rawExpression
            })
        }catch(error){
            next(error)
        }
    }

    async getAllRawExpressions(req:Request, res:Response, next:NextFunction){
        try{
            const rawExpressions = await this.service.getAllRawExpressions(req.query)
            res.status(200).json({
                success: true,
                data: rawExpressions
            })
        }catch(error){
            next(error)
        }
    }

    async getPaginatedRawExpressions(req:Request, res:Response, next:NextFunction){
        try{
            const paginationQuery = paginationQueryZodSchema.parse(req.query)
            const filter = rawExpressionQueryZodSchema.parse(req.query)
            const rawExpressions = await this.service.getPaginatedRawExpression(filter,paginationQuery);
            res.status(200).json({
                success: true,
                data: rawExpressions
            })
        }catch(error){
            next(error)
        }
    }

    async updateRawExpression(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const{id} = req.params;
            const rawExpression = await this.service.updateRawExpression(id, req.body);
            res.status(201).json({
                success: true,
                data: rawExpression
            })
        }catch(error){
            next(error)
        }
    }

    async deleteRawExpression(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const {id} = req.params;
            const deletedRawExpression = await this.service.deleteRawExpression(id);
            res.status(200).json({
                success: true,
                data: deletedRawExpression
            })
        }catch(error){
            next(error)
        }
    }
}

const rawExpressionRepository = new RawExpressionRepository();
const rawExpressionService = new RawExpressionService(rawExpressionRepository)

export default new RawExpressionController(rawExpressionService);