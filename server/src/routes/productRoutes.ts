import express from "express";

import {
    getAllProducts,
    getProductById,
    filterProducts
} from "../controllers/productController";

const router = express.Router();

router.get("/", filterProducts);
router.get("/:id", getProductById);

export default router;