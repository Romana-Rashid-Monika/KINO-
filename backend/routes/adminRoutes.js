import express from "express";
import { addProduct, updateProduct, deleteProduct } from "../controllers/adminController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// শুধু admin user access করতে পারবে
router.post("/add", authMiddleware, addProduct);
router.put("/update/:id", authMiddleware, updateProduct);
router.delete("/delete/:id", authMiddleware, deleteProduct);

export default router;
