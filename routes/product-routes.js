import express from "express";
import { createProduct, getProducts } from "../controllers/product-controller.js";
import upload from "../utilities/upload.js";
import { authenticate } from "../utilities/authentication.js";

const router = express.Router()

router.post('/products', authenticate, upload.single("image"), createProduct)
router.get('/products', authenticate, getProducts)

export default router;