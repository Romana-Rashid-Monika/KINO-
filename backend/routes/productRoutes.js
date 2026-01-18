import express from "express";
import { getProducts } from "../controllers/productController";
const router = express.Router();

router.get("/:category", getProducts);

module.exports = router;
