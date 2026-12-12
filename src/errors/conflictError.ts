import { AppError } from "./appError.js";

export class ConflictError extends AppError{
    constructor(message = "Resource already exists."){
        super(409, message);
        this.name = "ConflictError"
    }   
}