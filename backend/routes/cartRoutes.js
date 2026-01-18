import express from "express";
import { addToCart, getCart } from "../controllers/cartController";
const router = express.Router();

router.post("/", addToCart);
router.get("/:userId", getCart);

module.exports = router;
