import express from "express";
import { createProduct, getProducts, getProduct } from "../controllers/product-controller.js";
import upload from "../utilities/upload.js";
import { authenticate } from "../utilities/authentication.js";

const router = express.Router()

router.post('/products', authenticate, upload.single("image"), createProduct)
router.get('/products', authenticate, getProducts)
router.get('/products/:id', authenticate, getProduct)

export default router;