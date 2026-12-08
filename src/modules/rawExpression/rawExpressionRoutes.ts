import { Router } from "express";
import rawExpressionController from "./rawExpressionController.js";
import validatePagination from "../../middleware/validatePagination.js";
import validateObjectId from "../../middleware/validateObjectId.js";

const router = Router();

/////////////// CREATE RAW EXPRESSION ///////////////

router.post("/", (req,res,next) => 
    rawExpressionController.createRawExpression(req,res,next)
)


/////////////// GET RAW EXPRESSIONS ///////////////

router.get(
    "/",
    validatePagination,
    (req,res,next) => 
        rawExpressionController.getPaginatedRawExpressions(req,res,next)
)


/////////////// GET EXPRESSION BY ID ///////////////

router.get(
    "/:id",
    validateObjectId,
    (req,res,next) => 
        rawExpressionController.getRawExpressionById(req,res,next)
);


/////////////// UPDATE EXPRESSION ///////////////

router.patch(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        rawExpressionController.updateRawExpression(req, res, next)
);


/////////////// DELETE EXPRESSION ///////////////

router.delete(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        rawExpressionController.deleteRawExpression(req, res, next)
);


export default router;