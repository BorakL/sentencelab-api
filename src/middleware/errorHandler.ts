import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/appError.js";

export function errorHandler(
    error:unknown, 
    req:Request, 
    res: Response, 
    next:NextFunction
){
    if(error instanceof ZodError){
        return res.status(400).json({
            success: false,
            data: null,
            message: "Invalid request parameters."
        })
    }

    if(error instanceof AppError){
        return res.status(error.statusCode).json({
            success: false,
            data: null,
            message: error.message
        })
    }

    console.error(error);

    return res.status(500).json({
        success: false,
        data: null,
        message: "Internal server error"
    })
}