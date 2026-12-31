
import { Router } from "express";
import validatePagination from "../../middleware/validatePagination.js";
import validateObjectId from "../../middleware/validateObjectId.js";
import subCategoryController from "./subCategoryController.js";

const router = Router();


/////////////// CREATE CATEGORY ///////////////

router.post("/", (req, res, next) =>
    subCategoryController.createSubCategory(req, res, next)
);


/////////////// GET CATEGORIES ///////////////

router.get(
    "/",
    validatePagination,
    (req, res, next) =>
        subCategoryController.getPaginatedSubCategories(req, res, next)
);


/////////////// GET CATEGORY BY ID ///////////////

router.get(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        subCategoryController.getSubCategoryById(req, res, next)
);


/////////////// UPDATE CATEGORY ///////////////

router.patch(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        subCategoryController.updateSubCategory(req, res, next)
);


/////////////// DELETE CATEGORY ///////////////

router.delete(
    "/:id",
    validateObjectId,
    (req, res, next) =>
        subCategoryController.deleteSubCategory(req, res, next)
);


export default router;
