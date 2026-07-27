import express from "express";
import {createUser, login} from '../controllers/users-controller.js'

const router = express.Router()

router.post('/users', createUser);
router.post('/loginRoute', login)

export default router;