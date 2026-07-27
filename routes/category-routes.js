import express from "express"
import {createCategory, getCategories} from '../controllers/category-controller.js'

const router = express.Router()

router.post('/categoris', createCategory)
router.get('/categories', getCategories)

export default router;