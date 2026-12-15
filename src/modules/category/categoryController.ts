import type { NextFunction, Request, Response } from "express";
import CategoryService from "./categoryService.js";
import CategoryRepository from "./categoryRepository.js";
import { categoryQueryZodSchema } from "../../models/category/categoryZodShemas.js";
import { escapeRegex } from "../../utils/expressionUtils.js";
import { paginationQueryZodSchema } from "../../types/sharedZodSchemas.js";

class CategoryController {
    private service: CategoryService;
    constructor(service: CategoryService){
        this.service = service;
    }

    async createCategory(req:Request, res: Response, next: NextFunction) {
        try{
            const category = await this.service.createCategory(req.body);
            res.status(201).json({
                success: true,
                data: category
            })
        }catch(error){
            next(error)
        }
    }

    async getCategoryById(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const category = await this.service.getCategoryById(req.params.id);
            res.status(200).json({
                success: true,
                data: category
            })
        }catch(error){
            next(error);
        }
    }

    async getAllCategories(req:Request, res:Response, next:NextFunction){
        try{
            const categories = await this.service.getAllCategories(req.query);
            res.status(200).json({
                success: true,
                data: categories
            })
        }catch(error){
            next(error);
        }
    }

    async getPaginatedCategories(req:Request, res:Response, next:NextFunction){
        try{
            const query = categoryQueryZodSchema.parse(req.query);
            const paginationQuery = paginationQueryZodSchema.parse(req.query);
            const {title,area} = query;
            const filter = {
                ...(area && {
                    area: {
                        $regex: escapeRegex(area),
                        $options: "i"
                    }
                }),
                ...(title && {
                    title:{
                        $regex: escapeRegex(title),
                        $options: "i"
                    }
                })
            };
            const categories = await this.service.getPaginatedCategories(
                filter,
                paginationQuery
            );
            res.status(200).json({
                success: true,
                data: categories
            })
        }catch(error){
            next(error)
        }
    }

    async updateCategory(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const updatedCategory = await this.service.updateCategory(req.params.id, req.body);
            res.status(201).json({
                success: true,
                data: updatedCategory
            })
        }catch(error){
            next(error)
        }
    }

    async deleteCategory(req:Request<{id:string}>, res:Response, next:NextFunction){
        try{
            const deletedCategory = await this.service.deleteCategory(req.params.id);
            res.status(200).json({
                success: true,
                data: deletedCategory
            })
        }catch(error){
            next(error)
        }
    }
}

const categoryRepository = new CategoryRepository();
const categoryService = new CategoryService(categoryRepository);

export default new CategoryController(categoryService);