
import { Router } from "express";
import validatePagination from "../../middleware/validatePagination.js";
import validateObjectId from "../../middleware/validateObjectId.js";
import subcategoryController from "./subcategoryController.js";

const router = Router();


/////////////// CREATE SUBCATEGORY ///////////////

router.post("/", (req, res, next) =>
    subcategoryController.createSubcategory(req, res, next)
);


/////////////// GET SUBCATEGORIES ///////////////

router.get(
    "/",
    validatePagination,
    (req, res, next) =>
        subcategoryController.getPaginatedSubcategories(req, res, next)
);


/////////////// GET SUBCATEGORY BY ID ///////////////

router.get(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        subcategoryController.getSubcategoryById(req, res, next)
);


/////////////// UPDATE SUBCATEGORY ///////////////

router.patch(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        subcategoryController.updateSubcategory(req, res, next)
);


/////////////// DELETE SUBCATEGORY ///////////////

router.delete(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        subcategoryController.deleteSubcategory(req, res, next)
);


export default router;
