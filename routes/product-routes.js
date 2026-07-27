import express from "express";
import { createProduct, getProducts } from "../controllers/product-controller.js";
import upload from "../utilities/upload.js";
import { authenticate } from "../utilities/authentication.js";

const router = express.Router()

router.post('/productsRoute', authenticate, upload.single("image"), createProduct)
router.get('/productsRoute', authenticate, getProducts)

export default router;