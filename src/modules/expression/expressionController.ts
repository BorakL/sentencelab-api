import type { NextFunction, Request, Response } from "express";
import ExpressionService from "./expressionService.js";
import ExpressionRepository from "./expressionRepository.js";
import type { ExpressionType } from "../../types/grammarTypes.js";
import { expressionQueryZodSchema } from "../../models/expression/expressionZodShemas.js";
import { escapeRegex } from "../../utils/expressionUtils.js";
import { paginationQueryZodSchema } from "../../types/sharedZodSchemas.js";

class ExpressionController{
    private service: ExpressionService;
    constructor(service: ExpressionService){
        this.service = service;
    }

    async createExpression(req:Request, res:Response, next:NextFunction){
        try{
            const expression = await this.service.createExpression(req.body);
            res.status(201).json({
                success: true,
                data: expression
            })
        }catch(error){
            next(error)
        }
    }

    async createExpressionsByType(req:Request, res:Response, next:NextFunction){
        try{
            const {type} = req.params;
            const result = await this.service.createExpressionsByType(
                type as ExpressionType
            )
            return res.status(200).json({
                message: "Expressions processed successfully.",
                data: result
            })
        }catch(error){
            next(error)
        }
    }

    async getExpressionById(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const {id} = req.params
            const expression = await this.service.getExpressionById(id)
            res.status(200).json({
                success: true,
                data: expression
            })
        }catch(error){
            next(error)
        }
    }

    async getAllExpressions(req:Request, res:Response, next: NextFunction){
        try{
            const expressions = await this.service.getAllExpressions(req.query);
            res.status(200).json({
                success: true,
                data: expressions
            })
        }catch(error){
            next(error)
        }
    }

    async getPaginatedExpressions(req:Request, res:Response, next:NextFunction){
        try{
            const query = expressionQueryZodSchema.parse(req.query);
            const paginationQuery = paginationQueryZodSchema.parse(req.query);
            const {type,level,text} = query;
            const filter = {
                ...(type && { 
                    type: {
                        $regex: escapeRegex(type),
                        $options: "i"
                    }
                 }),
                ...(level && { 
                    level: {
                        $regex: escapeRegex(level),
                        $options: "i"
                    }
                 }),
                ...(text && { 
                    text: {
                        $regex: escapeRegex(text),
                        $options: "i"
                    }
                 })
            };

            const expressions = await this.service.getPaginatedExpressions(
                filter,
                paginationQuery
            );
            
            res.status(200).json({
                success: true,
                data: expressions
            });
        }catch(error){
            next(error)
        }
    }

    async updateExpression(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const{id} = req.params;
            const expression = await this.service.updateExpression(id, req.body);
            res.status(201).json({
                success: true,
                data: expression
            })
        }catch(error){
            next(error)
        }
    }

    async deleteExpression(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const{id} = req.params;
            const deletedExpression = await this.service.deleteExpression(id);
            res.status(200).json({
                success: true,
                data: deletedExpression
            })
        }catch(error){
            next(error)
        }
    }
}


const expressionRepository = new ExpressionRepository();
const expressionService = new ExpressionService(expressionRepository)

export default new ExpressionController(expressionService);