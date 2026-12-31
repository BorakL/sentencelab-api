import type { NextFunction, Request, Response } from "express";
import CategoryService from "./subCategoryService.js";
import CategoryRepository from "./subCategoryRepository.js";
import { escapeRegex } from "../../utils/expressionUtils.js";
import { paginationQueryZodSchema } from "../../types/sharedZodSchemas.js";
import type SubCategoryService from "./subCategoryService.js";
import { subCategoryQueryZodSchema } from "../../models/subCategory/subCategoryZodShemas.js";

class SubCategoryController {
    private service: SubCategoryService;
    constructor(service: SubCategoryService){
        this.service = service;
    }

    async createSubCategory(req:Request, res: Response, next: NextFunction) {
        try{
            const subCategory = await this.service.createSubCategory(req.body);
            res.status(201).json({
                success: true,
                data: subCategory
            })
        }catch(error){
            next(error)
        }
    }

    async getSubCategoryById(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const subCategory = await this.service.getSubCategoryById(req.params.id);
            res.status(200).json({
                success: true,
                data: subCategory
            })
        }catch(error){
            next(error);
        }
    }

    async getAllSubCategories(req:Request, res:Response, next:NextFunction){
        try{
            const subCategories = await this.service.getAllSubCategories(req.query);
            res.status(200).json({
                success: true,
                data: subCategories
            })
        }catch(error){
            next(error);
        }
    }

    async getPaginatedSubCategories(req:Request, res:Response, next:NextFunction){
        try{
            const query = subCategoryQueryZodSchema.parse(req.query);
            const paginationQuery = paginationQueryZodSchema.parse(req.query);
            const {title} = query;
            const filter = {
                ...(title && {
                    title:{
                        $regex: escapeRegex(title),
                        $options: "i"
                    }
                })
            };
            const subCategories = await this.service.getPaginatedSubCategories(
                filter,
                paginationQuery
            );
            res.status(200).json({
                success: true,
                data: subCategories
            })
        }catch(error){
            next(error)
        }
    }

    async updateSubCategory(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const updatedSubCategory = await this.service.updateSubCategory(req.params.id, req.body);
            res.status(201).json({
                success: true,
                data: updatedSubCategory
            })
        }catch(error){
            next(error)
        }
    }

    async deleteSubCategory(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const deletedSubCategory = await this.service.deleteSubCategory(req.params.id);
            res.status(200).json({
                success: true,
                data: deletedSubCategory
            })
        }catch(error){
            next(error)
        }
    }
}

const subCategoryRepository = new CategoryRepository();
const subCategoryService = new CategoryService(subCategoryRepository);

export default new SubCategoryController(subCategoryService);